// M5: ResilientImage fallback check (F-16) — dependency-free (Node 22 + Chrome DevTools Protocol).
// Blocks one approved image with Network.setBlockedURLs, reloads, and confirms the branded placeholder
// (div[role=img] with the image's alt text) replaces it while every other image still loads.
// Usage: node fallback-check.mjs [baseUrl]   Writes fallback-check.json and fallback/*.png next to this file only.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const BASE = process.argv[2] || 'http://127.0.0.1:3000';
const PORT = 9336;
const PROFILE = fs.mkdtempSync(path.join(os.tmpdir(), 'veron-fallback-chrome-'));
const SHOTS = path.join(HERE, 'fallback');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
fs.mkdirSync(SHOTS, { recursive: true });

const BLOCKED = [
  { name: 'product card (SSR image)', url: '/images/products/bonded-trench-coat/primary.webp', alt: 'Bonded Technical Trench Coat' },
  { name: 'brand story (SSR image)', url: '/images/brand/brand-story-atelier.webp' },
];

const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE}`,
  '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--force-color-profile=srgb', 'about:blank',
], { stdio: 'ignore' });
let target;
for (let i = 0; i < 60; i++) { try { target = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json(); break; } catch { await sleep(250); } }
const ws = new WebSocket(target.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
let seq = 0; const pending = new Map(); const consoleErrors = [];
ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { const { resolve, reject } = pending.get(m.id); pending.delete(m.id); m.error ? reject(new Error(m.error.message)) : resolve(m.result); }
  else if (m.method === 'Runtime.exceptionThrown') consoleErrors.push(m.params.exceptionDetails.text);
  else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') consoleErrors.push(m.params.args.map((a) => a.value ?? a.description).join(' '));
};
const send = (method, params = {}) => new Promise((resolve, reject) => { const id = ++seq; pending.set(id, { resolve, reject }); ws.send(JSON.stringify({ id, method, params })); });
const evaluate = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.text); return r.result.value; };

await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
await send('Network.setCacheDisabled', { cacheDisabled: true });
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await send('Network.setBlockedURLs', { urls: BLOCKED.map((b) => `*${b.url}`) });
await send('Page.navigate', { url: `${BASE}/` });
await sleep(2500);

const state = await evaluate(`(() => {
  const ph = [...document.querySelectorAll('#root div[role=img]')].map((d) => ({ label: d.getAttribute('aria-label'), text: d.textContent.trim(), w: Math.round(d.getBoundingClientRect().width), h: Math.round(d.getBoundingClientRect().height) }));
  const imgs = [...document.querySelectorAll('#root img')].map((i) => ({ src: i.getAttribute('src'), ok: i.complete && i.naturalWidth > 0 }));
  return { placeholders: ph, imgs };
})()`);

const checks = [];
const check = (name, ok, detail = {}) => { checks.push({ name, ok: !!ok, ...detail }); console.log(`  ${ok ? '✓' : '✗'} ${name}${ok ? '' : ' ' + JSON.stringify(detail)}`); };
const blockedSrcs = BLOCKED.map((b) => b.url);
check('blocked images are no longer rendered as <img>', state.imgs.every((i) => !blockedSrcs.includes(i.src)), { remaining: state.imgs.filter((i) => blockedSrcs.includes(i.src)) });
check('a branded placeholder replaces each blocked image', state.placeholders.length >= BLOCKED.length, { placeholders: state.placeholders });
check('placeholder for the product card keeps its alt text as aria-label', state.placeholders.some((p) => p.label?.includes(BLOCKED[0].alt)), { placeholders: state.placeholders });
check('placeholders have a non-zero box (layout preserved)', state.placeholders.every((p) => p.w > 0 && p.h > 0), { placeholders: state.placeholders });
check('every other image still loads', state.imgs.every((i) => i.ok), { failed: state.imgs.filter((i) => !i.ok) });
check('no JavaScript errors or hydration warnings', consoleErrors.filter((e) => !/Failed to load resource/.test(e)).length === 0, { consoleErrors });

const rect = await evaluate(`(() => { const d = [...document.querySelectorAll('#root div[role=img]')].find((x) => (x.getAttribute('aria-label') || '').includes(${JSON.stringify(BLOCKED[0].alt)})); if (!d) return null; d.scrollIntoView({ block: 'center', behavior: 'instant' }); const r = d.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, width: Math.ceil(r.width), height: Math.ceil(r.height) }; })()`);
if (rect) {
  await sleep(400);
  const { data } = await send('Page.captureScreenshot', { format: 'png', clip: { ...rect, scale: 1 }, captureBeyondViewport: true });
  fs.writeFileSync(path.join(SHOTS, 'product-card-placeholder.png'), Buffer.from(data, 'base64'));
}

const summary = { total: checks.length, passed: checks.filter((c) => c.ok).length };
fs.writeFileSync(path.join(HERE, 'fallback-check.json'), JSON.stringify({ capturedAt: new Date().toISOString(), baseUrl: BASE, blocked: BLOCKED, summary, checks, state }, null, 2));
console.log(`\n${summary.passed}/${summary.total} fallback checks passed`);
ws.close(); chrome.kill();
try { fs.rmSync(PROFILE, { recursive: true, force: true }); } catch {}
process.exit(summary.passed === summary.total ? 0 : 1);
