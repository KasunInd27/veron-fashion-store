// Compares this folder's baseline-data.json with the approved baseline (read-only).
// Usage: node compare-to-baseline.mjs   Writes comparison.json next to this file only.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const before = JSON.parse(fs.readFileSync(path.join(HERE, '../vite-2026-11-30/baseline-data.json'), 'utf8'));
const after = JSON.parse(fs.readFileSync(path.join(HERE, 'baseline-data.json'), 'utf8'));
const out = {};
for (const vp of Object.keys(after.viewports)) {
  const a = after.viewports[vp], b = before.viewports[vp];
  const secB = new Map(b.sections.map((s) => [s.id, s]));
  const sectionDiffs = a.sections.map((s) => { const o = secB.get(s.id); return { id: s.id, before: o?.height, after: s.height, delta: o ? s.height - o.height : null }; }).filter((d) => d.delta !== 0);
  const remote = a.images.filter((i) => /googleusercontent/.test(i.src));
  out[vp] = {
    pageHeight: { before: b.pageHeight, after: a.pageHeight, delta: a.pageHeight - b.pageHeight },
    horizontalOverflow: { before: b.horizontalOverflow, after: a.horizontalOverflow },
    sectionHeightChanges: sectionDiffs,
    images: { before: { total: b.images.length, loaded: b.images.filter((i) => i.loaded).length }, after: { total: a.images.length, loaded: a.images.filter((i) => i.loaded).length } },
    fallbacks: { before: b.fallbacks.length, after: a.fallbacks.length, afterList: a.fallbacks },
    remoteImagesAfter: remote.length,
    networkFailures: { before: b.networkFailures.length, after: a.networkFailures.map((f) => `${f.status || f.errorText} ${f.url}`) },
    consoleErrors: a.console.filter((c) => /error|exception/i.test(c.level)).map((c) => c.text),
    imageRatioMismatches: a.images.filter((i) => i.loaded && i.naturalRatio && i.boxRatio && i.objectFit === 'cover' && Math.abs(i.naturalRatio - i.boxRatio) > 0.02).map((i) => `${i.src.replace(/^https?:\/\/[^/]+/, '')} natural ${i.naturalRatio} box ${i.boxRatio}`),
  };
}
out.servedFilesIdenticalToDisk = after.verification.imageChecks.every((c) => c.identical);
out.servedFileCount = after.verification.imageChecks.length;
fs.writeFileSync(path.join(HERE, 'comparison.json'), JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
