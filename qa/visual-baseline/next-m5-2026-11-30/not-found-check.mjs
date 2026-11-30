// M5-f: custom 404 page check — dependency-free (Node 22 + Chrome DevTools Protocol).
// For each viewport: loads a nonexistent URL, checks status, content, tokens, layout and console,
// captures a screenshot, then clicks each home link (wordmark, CTA) and confirms the storefront loads.
// Usage: node not-found-check.mjs [baseUrl]   Writes not-found-check.json and not-found/*.png next to this file only.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const BASE = process.argv[2] || 'http://127.0.0.1:3000';
const MISSING = '/this-page-does-not-exist';
const PORT = 9337;
const PROFILE = fs.mkdtempSync(path.join(os.tmpdir(), 'veron-404-chrome-'));
const SHOTS = path.join(HERE, 'not-found');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
fs.mkdirSync(SHOTS, { recursive: true });

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900, mobile: false },
  { name: 'tablet', width: 768, height: 1024, mobile: true },
  { name: 'mobile', width: 375, height: 812, mobile: true },
];

const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE}`,
  '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--force-color-profile=srgb', 'about:blank',
], { stdio: 'ignore' });
let target;
for (let i = 0; i < 60; i++) { try { target = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json(); break; } catch { await sleep(250); } }
const ws = new WebSocket(target.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
let seq = 0; const pending = new Map();
let consoleMsgs = []; let docStatus = []; let netFailures = [];
ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { const { resolve, reject } = pending.get(m.id); pending.delete(m.id); m.error ? reject(new Error(m.error.message)) : resolve(m.result); return; }
  const p = m.params;
  if (m.method === 'Runtime.exceptionThrown') consoleMsgs.push({ type: 'exception', text: p.exceptionDetails.exception?.description || p.exceptionDetails.text });
  if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(p.type)) consoleMsgs.push({ type: p.type, text: p.args.map((a) => a.value ?? a.description).join(' ') });
  if (m.method === 'Log.entryAdded' && ['error', 'warning'].includes(p.entry.level)) consoleMsgs.push({ type: `log-${p.entry.level}`, text: p.entry.text, url: p.entry.url });
  if (m.method === 'Network.responseReceived' && p.type === 'Document') docStatus.push({ url: p.response.url, status: p.response.status });
  if (m.method === 'Network.responseReceived' && p.type !== 'Document' && p.response.status >= 400) netFailures.push({ url: p.response.url, status: p.response.status });
  if (m.method === 'Network.loadingFailed' && !p.canceled) netFailures.push({ error: p.errorText });
};
const send = (method, params = {}) => new Promise((resolve, reject) => { const id = ++seq; pending.set(id, { resolve, reject }); ws.send(JSON.stringify({ id, method, params })); });
const evaluate = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.text); return r.result.value; };
await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable'); await send('Log.enable');
await send('Network.setCacheDisabled', { cacheDisabled: true });

const checks = [];
const check = (vp, name, ok, detail = {}) => { checks.push({ viewport: vp, name, ok: !!ok, ...detail }); console.log(`  ${ok ? '✓' : '✗'} [${vp}] ${name}${ok ? '' : ' ' + JSON.stringify(detail)}`); };

async function load404(vp) {
  consoleMsgs = []; docStatus = []; netFailures = [];
  await send('Page.navigate', { url: `${BASE}${MISSING}` });
  await sleep(2500);
  await evaluate(`document.fonts.ready.then(() => true)`);
}
async function clickAndWaitHome(selector) {
  const r = await evaluate(`(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (!el) return null; const b = el.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; })()`);
  if (!r) return { clicked: false };
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: r.x, y: r.y, button: 'left', clickCount: 1 });
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: r.x, y: r.y, button: 'left', clickCount: 1 });
  for (let i = 0; i < 40; i++) { await sleep(250); if (await evaluate(`location.pathname === '/' && !!document.getElementById('hero') && !!document.getElementById('featured')`)) break; }
  return { clicked: true, ...(await evaluate(`({ path: location.pathname, hero: !!document.getElementById('hero'), featured: !!document.getElementById('featured'), title: document.title, h1: document.querySelector('h1')?.textContent.trim() })`)) };
}

const results = { capturedAt: new Date().toISOString(), baseUrl: BASE, url: MISSING, viewports: {} };
for (const vp of VIEWPORTS) {
  await send('Emulation.setDeviceMetricsOverride', { width: vp.width, height: vp.height, deviceScaleFactor: 1, mobile: vp.mobile });
  await send('Emulation.setTouchEmulationEnabled', { enabled: vp.mobile });
  await load404(vp);

  const s = await evaluate(`(() => {
    const cs = (el) => el && getComputedStyle(el);
    const q = (sel) => document.querySelector(sel);
    const box = (el) => { if (!el) return null; const r = el.getBoundingClientRect(); return { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) }; };
    const main = q('#root > main'); const h1 = q('main h1'); const eyebrow = q('main span.font-mono'); const p = q('main p');
    const cta = [...document.querySelectorAll('main a[href="/"]')].find((a) => a.textContent.includes('Return to the Flagship'));
    const mark = q('main a[aria-label="VÉRON Home"]');
    return {
      title: document.title, robots: q('meta[name=robots]')?.content, icon: q('link[rel=icon]')?.getAttribute('href'),
      eyebrow: eyebrow?.textContent.trim(), h1: h1?.textContent.trim(), p: p?.textContent.replace(/\\s+/g, ' ').trim(), cta: cta?.textContent.trim(),
      headerCount: document.querySelectorAll('header, footer, nav').length,
      markHref: mark?.getAttribute('href'), markText: mark?.textContent.trim(), markSvg: !!mark?.querySelector('svg path[d="M4 5L12 19L20 5"]'),
      bodyBg: cs(document.body).backgroundColor,
      h1Font: cs(h1)?.fontFamily, h1Size: cs(h1)?.fontSize, h1Color: cs(h1)?.color, h1Align: cs(h1)?.textAlign,
      eyebrowFont: cs(eyebrow)?.fontFamily, eyebrowColor: cs(eyebrow)?.color, eyebrowTransform: cs(eyebrow)?.textTransform,
      pColor: cs(p)?.color, pFont: cs(p)?.fontFamily,
      ctaBg: cs(cta)?.backgroundColor, ctaColor: cs(cta)?.color, ctaTransform: cs(cta)?.textTransform,
      animations: document.getAnimations().length,
      boxes: { main: box(main), mark: box(mark), eyebrow: box(eyebrow), h1: box(h1), p: box(p), cta: box(cta) },
      scrollWidth: document.documentElement.scrollWidth, innerWidth, scrollHeight: document.documentElement.scrollHeight, innerHeight,
      iconLigaturesVisible: [...document.querySelectorAll('main .material-symbols-outlined')].length,
    };
  })()`);
  const { data } = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(SHOTS, `${vp.name}-404.png`), Buffer.from(data, 'base64'));

  const v = vp.name;
  check(v, 'nonexistent URL returns HTTP 404', docStatus.some((d) => d.url.endsWith(MISSING) && d.status === 404), { docStatus });
  check(v, 'title and noindex', s.title === 'Page Not Found — VÉRON' && s.robots === 'noindex', { title: s.title, robots: s.robots });
  check(v, 'favicon link present', /^\/icon\.svg/.test(s.icon || ''), { icon: s.icon });
  check(v, 'approved copy (eyebrow, heading, text, CTA)',
    s.eyebrow === 'Error 404' && s.h1 === 'This piece is not in the collection.' &&
    s.p === "The page you're looking for may have moved or no longer exists. Return to the flagship to continue browsing the collection." &&
    s.cta === 'Return to the Flagship', { eyebrow: s.eyebrow, h1: s.h1, p: s.p, cta: s.cta });
  check(v, 'brand mark + wordmark link to /', s.markHref === '/' && s.markText === 'VÉRON' && s.markSvg, { markHref: s.markHref, markText: s.markText });
  check(v, 'no header / nav / footer', s.headerCount === 0, { headerCount: s.headerCount });
  check(v, 'tokens: surface #F7F5F0, Playfair heading #252525, Red Hat Mono eyebrow in primary, Poppins copy',
    s.bodyBg === 'rgb(247, 245, 240)' && /Playfair/.test(s.h1Font) && s.h1Color === 'rgb(37, 37, 37)' &&
    /Red Hat Mono/.test(s.eyebrowFont) && s.eyebrowColor === 'rgb(127, 48, 21)' && s.eyebrowTransform === 'uppercase' && /Poppins/.test(s.pFont),
    { bodyBg: s.bodyBg, h1Font: s.h1Font, h1Color: s.h1Color, eyebrowFont: s.eyebrowFont, eyebrowColor: s.eyebrowColor, pFont: s.pFont });
  check(v, 'CTA uses the primary button style', s.ctaBg === 'rgb(127, 48, 21)' && s.ctaTransform === 'uppercase', { ctaBg: s.ctaBg, ctaColor: s.ctaColor });
  check(v, 'no running animations', s.animations === 0, { animations: s.animations });
  check(v, 'no horizontal overflow', s.scrollWidth <= s.innerWidth, { scrollWidth: s.scrollWidth, innerWidth: s.innerWidth });
  check(v, 'content fits the viewport (no vertical scroll)', s.scrollHeight <= s.innerHeight, { scrollHeight: s.scrollHeight, innerHeight: s.innerHeight });
  check(v, 'all content boxes inside the viewport width', Object.values(s.boxes).every((b) => b && b.x >= 0 && b.x + b.w <= vp.width), { boxes: s.boxes });
  const relevant = consoleMsgs.filter((m) => !(/404/.test(m.text) && /does-not-exist/.test(m.url || m.text)));
  check(v, 'no console errors, exceptions or hydration warnings', relevant.length === 0, { consoleMsgs });
  check(v, 'no failed subresource requests', netFailures.length === 0, { netFailures });

  const viaCta = await clickAndWaitHome('main a[href="/"]:not([aria-label])');
  check(v, 'CTA "Return to the Flagship" navigates to the storefront', viaCta.path === '/' && viaCta.hero && viaCta.featured, viaCta);
  await load404(vp);
  const viaMark = await clickAndWaitHome('main a[aria-label="VÉRON Home"]');
  check(v, 'brand wordmark navigates to the storefront', viaMark.path === '/' && viaMark.hero && viaMark.featured, viaMark);
  const afterNav = consoleMsgs.filter((m) => !(/404/.test(m.text) && /does-not-exist/.test(m.url || m.text)));
  check(v, 'no console errors after client-side navigation home', afterNav.length === 0, { consoleMsgs });

  results.viewports[v] = { state: s, viaCta, viaMark };
}

const summary = { total: checks.length, passed: checks.filter((c) => c.ok).length };
fs.writeFileSync(path.join(HERE, 'not-found-check.json'), JSON.stringify({ ...results, summary, checks }, null, 2));
console.log(`\n${summary.passed}/${summary.total} not-found checks passed`);
ws.close(); chrome.kill();
try { fs.rmSync(PROFILE, { recursive: true, force: true }); } catch {}
process.exit(summary.passed === summary.total ? 0 : 1);
