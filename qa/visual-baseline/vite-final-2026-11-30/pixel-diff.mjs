// Dependency-free PNG pixel diff (8-bit, non-interlaced, RGB/RGBA). Usage: node pngdiff.mjs <dirA> <dirB> <list-of-relative-files...>
import fs from 'node:fs';
import zlib from 'node:zlib';
import path from 'node:path';

function decode(file) {
  const buf = fs.readFileSync(file);
  let p = 8, w, h, bd, ct, il; const idat = [];
  while (p < buf.length) {
    const len = buf.readUInt32BE(p), type = buf.toString('ascii', p + 4, p + 8), d = buf.subarray(p + 8, p + 8 + len);
    if (type === 'IHDR') { w = d.readUInt32BE(0); h = d.readUInt32BE(4); bd = d[8]; ct = d[9]; il = d[12]; }
    else if (type === 'IDAT') idat.push(d);
    else if (type === 'IEND') break;
    p += 12 + len;
  }
  if (bd !== 8 || il !== 0 || (ct !== 2 && ct !== 6)) throw new Error(`unsupported PNG ${file} bd=${bd} ct=${ct} il=${il}`);
  const bpp = ct === 6 ? 4 : 3, stride = w * bpp, raw = zlib.inflateSync(Buffer.concat(idat));
  const out = Buffer.alloc(h * stride); let prev = Buffer.alloc(stride);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (stride + 1)], line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1)), cur = out.subarray(y * stride, (y + 1) * stride);
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? cur[x - bpp] : 0, b = prev[x], c = x >= bpp ? prev[x - bpp] : 0; let v = line[x];
      if (f === 1) v += a; else if (f === 2) v += b; else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) { const pp = a + b - c, pa = Math.abs(pp - a), pb = Math.abs(pp - b), pc = Math.abs(pp - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      cur[x] = v & 255;
    }
    prev = cur;
  }
  return { w, h, bpp, px: out };
}

const [dirA, dirB, ...files] = process.argv.slice(2);
const rows = [];
for (const f of files) {
  const A = decode(path.join(dirA, f)), B = decode(path.join(dirB, f));
  if (A.w !== B.w || A.h !== B.h) { rows.push({ f, note: `size ${A.w}x${A.h} vs ${B.w}x${B.h}` }); continue; }
  let n = 0, max = 0, x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
  for (let y = 0; y < A.h; y++) for (let x = 0; x < A.w; x++) {
    const ia = (y * A.w + x) * A.bpp, ib = (y * B.w + x) * B.bpp; let dmax = 0;
    for (let c = 0; c < 3; c++) dmax = Math.max(dmax, Math.abs(A.px[ia + c] - B.px[ib + c]));
    if (dmax > 0) { n++; max = Math.max(max, dmax); if (x < x0) x0 = x; if (y < y0) y0 = y; if (x > x1) x1 = x; if (y > y1) y1 = y; }
  }
  rows.push({ f, size: `${A.w}x${A.h}`, diffPx: n, pct: +(100 * n / (A.w * A.h)).toFixed(4), maxDelta: max, bbox: n ? `${x0},${y0}–${x1},${y1}` : '' });
}
console.log(JSON.stringify(rows));
