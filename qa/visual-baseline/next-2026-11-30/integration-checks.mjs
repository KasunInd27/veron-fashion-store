// VÉRON asset integration checks — dependency-free (Node 22 + Chrome DevTools Protocol).
// Complements capture.mjs: every product (card, hover layer, modal Front/Detail), every lookbook look
// (tile + modal), Brand Story, 3D Atelier under all finishes (incl. served-file alpha) and search.
// Usage: node integration-checks.mjs [baseUrl]   Writes integration/ and integration-data.json next to this file only.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const BASE = process.argv[2] || 'http://127.0.0.1:3000';
const SHOTS = path.join(HERE, 'integration');
const PORT = 9334;
const PROFILE = fs.mkdtempSync(path.join(os.tmpdir(), 'veron-int-chrome-'));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
fs.mkdirSync(SHOTS, { recursive: true });

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900, mobile: false },
  { name: 'tablet', width: 768, height: 1024, mobile: true },
  { name: 'mobile', width: 375, height: 812, mobile: true },
];
const PRODUCTS = [
  ['Bonded Trench Coat', '/images/products/bonded-trench-coat/primary.webp', '/images/products/bonded-trench-coat/detail.webp'],
  ['Cropped Studio Blazer', '/images/products/cropped-studio-blazer/primary.webp', '/images/products/cropped-studio-blazer/detail.webp'],
  ['Ribbed Merino-Silk Knit', '/images/products/ribbed-merino-silk-knit/primary.webp', '/images/products/ribbed-merino-silk-knit/detail.webp'],
  ['Pleated Poplin Trousers', '/images/products/pleated-poplin-trousers/primary.webp', '/images/products/pleated-poplin-trousers/detail.webp'],
  ['Draped Silk Poplin Dress', '/images/products/draped-silk-atelier-dress/primary.webp', '/images/products/draped-silk-atelier-dress/detail.webp'],
  ['Modular Utility Blouson', '/images/products/modular-utility-blouson/primary.webp', '/images/products/modular-utility-blouson/detail.webp'],
];
const LOOKS = ['look-01-paris-arcade', 'look-02-milan-workshop', 'look-03-seoul-showroom', 'look-04-paris-atelier'].map((n) => `/images/lookbook/${n}.webp`);

const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE}`,
  '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--force-color-profile=srgb', 'about:blank',
], { stdio: 'ignore' });
let target;
for (let i = 0; i < 60; i++) { try { target = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json(); break; } catch { await sleep(250); } }
const ws = new WebSocket(target.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
let seq = 0; const pending = new Map(); const listeners = [];
ws.onmessage = (ev) => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { const { resolve, reject } = pending.get(m.id); pending.delete(m.id); m.error ? reject(new Error(m.error.message)) : resolve(m.result); } else if (m.method) listeners.forEach((fn) => fn(m)); };
const send = (method, params = {}) => new Promise((resolve, reject) => { const id = ++seq; pending.set(id, { resolve, reject }); ws.send(JSON.stringify({ id, method, params })); });
const evaluate = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };

let failures = [];
listeners.push((m) => {
  const p = m.params;
  if (m.method === 'Network.loadingFailed') failures.push({ requestId: p.requestId, error: p.errorText, blocked: p.blockedReason });
  if (m.method === 'Network.responseReceived' && p.response.status >= 400) failures.push({ url: p.response.url, status: p.response.status });
  if (m.method === 'Network.requestWillBeSent' && /googleusercontent/.test(p.request.url)) failures.push({ url: p.request.url, note: 'remote Google URL requested' });
});
await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
await send('Network.setCacheDisabled', { cacheDisabled: true });

const checks = [];
const check = (vp, name, ok, detail = {}) => { checks.push({ viewport: vp, name, ok: !!ok, ...detail }); console.log(`  ${ok ? '✓' : '✗'} ${name}${ok ? '' : ' ' + JSON.stringify(detail)}`); };
async function shot(vp, id, clip) {
  const params = { format: 'png' };
  if (clip) params.clip = { ...clip, scale: 1 }, params.captureBeyondViewport = true;
  const { data } = await send('Page.captureScreenshot', params);
  fs.mkdirSync(path.join(SHOTS, vp.name), { recursive: true });
  fs.writeFileSync(path.join(SHOTS, vp.name, `${id}.png`), Buffer.from(data, 'base64'));
}
const rectOf = (expr) => evaluate(`(() => { const el = ${expr}; if (!el) return null; const r = el.getBoundingClientRect(); return { x: Math.max(0, r.left + scrollX), y: Math.max(0, r.top + scrollY), width: Math.ceil(r.width), height: Math.ceil(r.height) }; })()`);
const vrectOf = (expr) => evaluate(`(() => { const el = ${expr}; if (!el) return null; const r = el.getBoundingClientRect(); return { x: Math.max(0, r.left), y: Math.max(0, r.top), width: Math.ceil(r.width), height: Math.ceil(r.height) }; })()`);
const scrollTo = (expr, off = 120) => evaluate(`(() => { const el = ${expr}; window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - ${off}, behavior: 'instant' }); return true; })()`);
const click = (expr) => evaluate(`(() => { const el = ${expr}; if (!el) return false; el.click(); return true; })()`);
const escape = () => evaluate(`window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))`);
const mouseTo = (x, y) => send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
const imgInfo = (expr) => evaluate(`(async () => { const i = ${expr}; if (!i) return null; if (!i.complete) await new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 8000); });
  return { src: new URL(i.currentSrc || i.src).pathname, alt: i.alt, loaded: i.complete && i.naturalWidth > 0, natural: i.naturalWidth + 'x' + i.naturalHeight, box: Math.round(i.getBoundingClientRect().width) + 'x' + Math.round(i.getBoundingClientRect().height), fit: getComputedStyle(i).objectFit }; })()`);
const fallbacks = () => evaluate(`[...document.querySelectorAll('div[role=img]')].map(d => d.getAttribute('aria-label'))`);
async function waitImages() { for (let i = 0; i < 80; i++) { if (await evaluate(`[...document.images].every(i => i.complete)`)) break; await sleep(250); } }

const results = { capturedAt: new Date().toISOString(), baseUrl: BASE, viewports: {} };

for (const vp of VIEWPORTS) {
  console.log(`\n=== ${vp.name}`);
  failures = [];
  await send('Emulation.setDeviceMetricsOverride', { width: vp.width, height: vp.height, deviceScaleFactor: 1, mobile: vp.mobile });
  await send('Emulation.setTouchEmulationEnabled', { enabled: vp.mobile, maxTouchPoints: vp.mobile ? 5 : 1 });
  await send('Page.navigate', { url: `${BASE}/` }); await sleep(1500); await waitImages();
  await click(`document.querySelector('[aria-label="Pause campaign slideshow"]')`);
  await mouseTo(2, 2);

  // --- Featured: show all six products
  await click(`[...document.querySelectorAll('#featured button')].find(b => b.textContent.includes('Shop All Pieces'))`); await sleep(800); await waitImages();
  for (const [name, primary, detail] of PRODUCTS) {
    const card = `document.querySelector('[aria-label="View details for ${name}"]')`;
    const p = await imgInfo(`${card}?.querySelectorAll('img')[0]`);
    const h = await imgInfo(`${card}?.querySelectorAll('img')[1]`);
    // The trench primary is the pre-existing 1086x1448 image (unchanged this phase); all new packshots are 896x1200.
    const expectPrimary = name === 'Bonded Trench Coat' ? '1086x1448' : '896x1200';
    check(vp.name, `${name}: card primary`, p?.loaded && p.src === primary && p.natural === expectPrimary, p || {});
    check(vp.name, `${name}: card hover layer`, h?.loaded && h.src === detail && h.natural === '896x1200', h || {});
    const slug = primary.split('/')[3];
    await scrollTo(card, 140); await sleep(300);
    if (vp.name === 'desktop') {
      const r = await vrectOf(card);
      await mouseTo(r.x + r.width / 2, r.y + r.height / 2); await sleep(1000);
      await shot(vp, `card-hover-${slug}`, await rectOf(card));
      await mouseTo(2, 2); await sleep(700);
    }
    await shot(vp, `card-rest-${slug}`, await rectOf(card));
    // Modal Front / Detail
    await click(card); await sleep(800);
    const dlg = `document.querySelector('[role=dialog][aria-label="${name}"]')`;
    const f = await imgInfo(`${dlg}?.querySelector('img')`);
    check(vp.name, `${name}: modal Front`, f?.loaded && f.src === primary, f || {});
    await shot(vp, `modal-front-${slug}`);
    await click(`[...${dlg}.querySelectorAll('button')].find(b => b.textContent.trim() === 'Detail')`); await sleep(700);
    const d = await imgInfo(`${dlg}?.querySelector('img')`);
    check(vp.name, `${name}: modal Detail`, d?.loaded && d.src === detail, d || {});
    await shot(vp, `modal-detail-${slug}`);
    await escape(); await sleep(500);
  }

  // --- Brand Story
  await scrollTo(`document.getElementById('story')`, 80); await sleep(400);
  const bs = await imgInfo(`document.querySelector('#story img')`);
  check(vp.name, 'Brand Story image (P11, native 1131x848)', bs?.loaded && bs.src === '/images/brand/brand-story-atelier.webp' && bs.natural === '1131x848', bs || {});
  await shot(vp, 'brand-story', await rectOf(`document.getElementById('story')`));

  // --- 3D Atelier: all finishes + served-file alpha
  const stageImg = `document.querySelector('#immersive-3d img')`;
  const sc = await imgInfo(stageImg);
  check(vp.name, 'Atelier sculpture (P12, native 1024x1024, object-contain)', sc?.loaded && sc.src === '/images/atelier/fabric-sculpture.webp' && sc.natural === '1024x1024' && sc.fit === 'contain', sc || {});
  const alpha = await evaluate(`(async () => { const b = await (await fetch('/images/atelier/fabric-sculpture.webp', { cache: 'no-store' })).blob();
    const bm = await createImageBitmap(b, { premultiplyAlpha: 'none' }); const c = new OffscreenCanvas(bm.width, bm.height); const x = c.getContext('2d'); x.drawImage(bm, 0, 0);
    const d = x.getImageData(0, 0, bm.width, bm.height).data; let t = 0, o = 0, s = 0; for (let i = 3; i < d.length; i += 4) { if (d[i] === 0) t++; else if (d[i] === 255) o++; else s++; }
    const at = (px, py) => d[(py * bm.width + px) * 4 + 3];
    return { type: b.type, transparentPx: t, opaquePx: o, semiPx: s, corners: [at(0,0), at(bm.width-1,0), at(0,bm.height-1), at(bm.width-1,bm.height-1)], centreHoleAlpha: at(bm.width >> 1, bm.height >> 1) }; })()`);
  check(vp.name, 'Atelier served file keeps transparency (corners alpha 0)', alpha.corners.every((a) => a === 0) && alpha.transparentPx > 100000, alpha);
  const finishes = await evaluate(`[...document.querySelectorAll('#immersive-3d button[aria-pressed]')].map(b => b.textContent.trim())`);
  check(vp.name, 'Atelier has 3 finish buttons', finishes.length === 3, { finishes });
  for (let i = 0; i < finishes.length; i++) {
    await click(`document.querySelectorAll('#immersive-3d button[aria-pressed]')[${i}]`); await sleep(600);
    await scrollTo(stageImg, 200); await sleep(300);
    const stage = `${stageImg}.parentElement.parentElement`;
    await shot(vp, `atelier-finish-${i + 1}`, await rectOf(stage));
    const st = await imgInfo(stageImg);
    check(vp.name, `Atelier finish ${i + 1} renders image (no fallback)`, st?.loaded, st || {});
  }

  // --- Lookbook tiles + modals
  for (let i = 0; i < LOOKS.length; i++) {
    const tile = `document.querySelectorAll('[aria-label^="Inspect "]')[${i}]`;
    const t = await imgInfo(`${tile}?.querySelector('img')`);
    check(vp.name, `Look ${i + 1}: tile`, t?.loaded && t.src === LOOKS[i] && t.natural === '1024x1024', t || {});
    await scrollTo(tile, 200); await sleep(300);
    if (vp.name === 'desktop') { const r = await vrectOf(tile); await mouseTo(r.x + r.width / 2, r.y + r.height / 2); await sleep(900); }
    await shot(vp, `look-${i + 1}-tile`, await rectOf(tile));
    await mouseTo(2, 2);
    await click(tile); await sleep(800);
    const m = await imgInfo(`document.querySelector('[role=dialog] img')`);
    check(vp.name, `Look ${i + 1}: modal`, m?.loaded && m.src === LOOKS[i], m || {});
    await shot(vp, `look-${i + 1}-modal`);
    await escape(); await sleep(500);
  }

  // --- Search modal thumbnails
  await click(`document.querySelector('[aria-label="Search catalog"]')`); await sleep(800); await waitImages();
  const sImgs = await evaluate(`[...document.querySelectorAll('[role=dialog] img')].map(i => ({ src: new URL(i.src).pathname, ok: i.complete && i.naturalWidth > 0 }))`);
  check(vp.name, 'Search modal thumbnails all load', sImgs.length > 0 && sImgs.every((s) => s.ok), { count: sImgs.length, bad: sImgs.filter((s) => !s.ok) });
  await shot(vp, 'search-modal'); await escape(); await sleep(400);

  // --- Global
  const fb = await fallbacks();
  check(vp.name, 'No ResilientImage fallbacks on page', fb.length === 0, { fallbacks: fb });
  const all = await evaluate(`[...document.querySelectorAll('#root img')].map(i => ({ src: i.currentSrc || i.src, ok: i.complete && i.naturalWidth > 0 }))`);
  check(vp.name, 'All page images loaded, none remote', all.every((a) => a.ok && !/googleusercontent/.test(a.src)), { total: all.length, bad: all.filter((a) => !a.ok || /googleusercontent/.test(a.src)) });
  // favicon.ico 404 is baseline known issue (BASELINE-REPORT.md), out of scope; recorded, not counted as an image failure.
  const knownFavicon = failures.filter((f) => /\/favicon\.ico$/.test(f.url || ''));
  const realFailures = failures.filter((f) => !knownFavicon.includes(f));
  check(vp.name, 'No failed / blocked / remote network requests (excl. known favicon 404)', realFailures.length === 0, { failures: realFailures });
  results.viewports[vp.name] = { alpha, imagesOnPage: all.length, knownIssues: knownFavicon };
}

results.checks = checks;
results.summary = { total: checks.length, passed: checks.filter((c) => c.ok).length, failed: checks.filter((c) => !c.ok).map((c) => `${c.viewport}: ${c.name}`) };
fs.writeFileSync(path.join(HERE, 'integration-data.json'), JSON.stringify(results, null, 2));
console.log(`\n${results.summary.passed}/${results.summary.total} checks passed`);
ws.close(); chrome.kill(); await sleep(500);
try { fs.rmSync(PROFILE, { recursive: true, force: true }); } catch {}
process.exit(results.summary.failed.length ? 1 : 0);
