// VÉRON visual baseline capture — dependency-free (Node 22 + Chrome DevTools Protocol).
// Usage: node capture.mjs [baseUrl]   (default http://127.0.0.1:3000)
// Writes screenshots/ and baseline-data.json next to this file. Does not touch app source.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import os from 'node:os';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '../../..');
const BASE = process.argv[2] || 'http://127.0.0.1:3000';
const SHOTS = path.join(HERE, 'screenshots');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PORT = 9333;
const PROFILE = fs.mkdtempSync(path.join(os.tmpdir(), 'veron-qa-chrome-'));

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900, mobile: false },
  { name: 'tablet', width: 768, height: 1024, mobile: true },
  { name: 'mobile', width: 375, height: 812, mobile: true },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
fs.mkdirSync(SHOTS, { recursive: true });

// ---------- Chrome + CDP plumbing ----------
const chrome = spawn(CHROME, [
  '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE}`,
  '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
  '--disable-extensions', '--force-color-profile=srgb', 'about:blank',
], { stdio: 'ignore' });

async function getJson(url, method = 'GET') {
  for (let i = 0; i < 50; i++) {
    try { const r = await fetch(url, { method }); return await r.json(); } catch { await sleep(200); }
  }
  throw new Error('Chrome debugging endpoint not reachable');
}

const version = await getJson(`http://127.0.0.1:${PORT}/json/version`);
const target = await getJson(`http://127.0.0.1:${PORT}/json/new?about:blank`, 'PUT');
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });

let seq = 0;
const pending = new Map();
const listeners = [];
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? reject(new Error(`${msg.error.message}`)) : resolve(msg.result);
  } else if (msg.method) listeners.forEach((fn) => fn(msg));
};
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++seq; pending.set(id, { resolve, reject });
  ws.send(JSON.stringify({ id, method, params }));
});
const evaluate = async (expr) => {
  const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result.value;
};

// ---------- network / console recording ----------
let netLog = new Map();
let consoleLog = [];
listeners.push((m) => {
  const p = m.params;
  if (m.method === 'Network.requestWillBeSent') {
    netLog.set(p.requestId, { url: p.request.url, type: p.type, initiator: p.initiator?.type });
  } else if (m.method === 'Network.responseReceived') {
    const e = netLog.get(p.requestId) || { url: p.response.url };
    Object.assign(e, { type: p.type, status: p.response.status, mime: p.response.mimeType, fromDisk: p.response.fromDiskCache });
    netLog.set(p.requestId, e);
  } else if (m.method === 'Network.loadingFinished') {
    const e = netLog.get(p.requestId); if (e) e.bytes = p.encodedDataLength;
  } else if (m.method === 'Network.loadingFailed') {
    const e = netLog.get(p.requestId) || {}; Object.assign(e, { failed: true, errorText: p.errorText, blockedReason: p.blockedReason });
    netLog.set(p.requestId, e);
  } else if (m.method === 'Runtime.consoleAPICalled') {
    consoleLog.push({ level: p.type, text: p.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 400) });
  } else if (m.method === 'Runtime.exceptionThrown') {
    consoleLog.push({ level: 'exception', text: (p.exceptionDetails.exception?.description || p.exceptionDetails.text).slice(0, 400) });
  } else if (m.method === 'Log.entryAdded') {
    consoleLog.push({ level: `log:${p.entry.level}`, text: `${p.entry.text} ${p.entry.url || ''}`.slice(0, 400) });
  }
});

await send('Page.enable');
await send('Runtime.enable');
await send('Network.enable');
await send('Log.enable');
await send('Network.setCacheDisabled', { cacheDisabled: true });

// ---------- helpers ----------
const manifest = [];
async function shot(vp, id, label, opts = {}) {
  const params = { format: 'png', captureBeyondViewport: !!opts.full || !!opts.clip };
  if (opts.full) {
    const h = await evaluate('Math.ceil(document.documentElement.scrollHeight)');
    params.clip = { x: 0, y: 0, width: vp.width, height: h, scale: 1 };
  } else if (opts.clip) params.clip = { ...opts.clip, scale: 1 };
  const { data } = await send('Page.captureScreenshot', params);
  const file = `${vp.name}/${id}.png`;
  fs.mkdirSync(path.join(SHOTS, vp.name), { recursive: true });
  fs.writeFileSync(path.join(SHOTS, file), Buffer.from(data, 'base64'));
  manifest.push({ viewport: vp.name, file: `screenshots/${file}`, label, kind: opts.full ? 'full-page' : opts.clip ? 'section-crop' : 'viewport' });
  console.log(`  ✓ ${file}`);
}
// Document-coordinate rect for a selector expression (JS expression returning an element)
async function docRect(elExpr) {
  return evaluate(`(() => { const el = ${elExpr}; if (!el) return null; const r = el.getBoundingClientRect();
    return { x: Math.max(0, r.left + scrollX), y: Math.max(0, r.top + scrollY), width: Math.ceil(r.width), height: Math.ceil(r.height) }; })()`);
}
const scrollTop = () => evaluate('window.scrollTo({ top: 0, behavior: "instant" })');
const scrollToEl = (elExpr, offset = 96) =>
  evaluate(`(() => { const el = ${elExpr}; const y = el.getBoundingClientRect().top + scrollY - ${offset}; window.scrollTo({ top: y, behavior: 'instant' }); return scrollY; })()`);
const click = (elExpr) => evaluate(`(() => { const el = ${elExpr}; if (!el) return false; el.click(); return true; })()`);
const escape = () => evaluate(`window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))`);
const mouseTo = (x, y) => send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
const mouseAway = () => mouseTo(2, 2);
async function viewportCenterOf(elExpr) {
  return evaluate(`(() => { const r = (${elExpr}).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
}
async function scrollDialogToBottom() {
  return evaluate(`(() => { const d = document.querySelector('[role=dialog]'); if (!d) return false;
    const els = [d, ...d.querySelectorAll('*')].filter(e => { const s = getComputedStyle(e); return /(auto|scroll)/.test(s.overflowY) && e.scrollHeight > e.clientHeight + 4; });
    els.forEach(e => e.scrollTop = e.scrollHeight); return els.length > 0; })()`);
}
async function waitForImages(timeout = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    const ok = await evaluate(`[...document.images].every(i => i.complete)`);
    if (ok) break;
    await sleep(250);
  }
  await evaluate('document.fonts.ready.then(() => true)');
}

const SECTIONS = [
  ['01-navigation', 'Navigation (sticky header)', `document.querySelector('header')`],
  ['02-hero', 'Hero Campaign', `document.getElementById('hero')`],
  ['03-collections', 'Seasonal Collections', `document.getElementById('collections')`],
  ['04-featured', 'Featured Pieces', `document.getElementById('featured')`],
  ['05-brand-story', 'Brand Story', `document.getElementById('story')`],
  ['06-atelier-3d', '3D Atelier', `document.getElementById('immersive-3d')`],
  ['07-trending-capsules', 'Trending capsules', `document.getElementById('trending')`],
  ['08-social-lookbook', 'Social Lookbook (Seen in Motion)', `[...document.querySelectorAll('section')].find(s => s.querySelector('h2')?.textContent.includes('Seen in Motion'))`],
  ['09-newsletter', 'Newsletter', `document.getElementById('newsletter-email')?.closest('section')`],
  ['10-footer', 'Footer', `document.querySelector('#root > div > footer')`],
];

// ---------- in-page measurement script ----------
const MEASURE = `(() => {
  const px = (v) => v;
  const visible = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const sectionOf = (el) => { const s = el.closest('section[id], header, #root > div > footer, section'); if (!s) return 'other';
    if (s.id) return s.id; if (s.tagName === 'HEADER') return 'header'; if (s.tagName === 'FOOTER') return 'footer';
    const h = s.querySelector('h2'); return h ? 'section:' + h.textContent.trim().slice(0, 30) : 'section'; };
  // Typography: unique style tuples of text-bearing elements
  const typo = new Map();
  for (const el of document.querySelectorAll('#root h1,#root h2,#root h3,#root h4,#root p,#root a,#root button,#root span,#root label,#root li,#root input,#root select')) {
    if (!visible(el) || el.closest('[role=dialog]')) continue;
    const own = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join(' ').trim();
    if (!own && !['INPUT','SELECT'].includes(el.tagName)) continue;
    const s = getComputedStyle(el);
    if (s.fontFamily.includes('Material Symbols')) continue;
    const key = [sectionOf(el), el.tagName.toLowerCase(), s.fontFamily.split(',')[0].replace(/"/g,''), s.fontSize, s.lineHeight, s.fontWeight, s.letterSpacing, s.textTransform, s.color].join('|');
    const e = typo.get(key) || { section: sectionOf(el), tag: el.tagName.toLowerCase(), family: s.fontFamily.split(',')[0].replace(/"/g,''), size: s.fontSize, lineHeight: s.lineHeight, weight: s.fontWeight, letterSpacing: s.letterSpacing, transform: s.textTransform, color: s.color, count: 0, samples: [] };
    e.count++; if (e.samples.length < 2) e.samples.push((own || el.value || '').slice(0, 48));
    typo.set(key, e);
  }
  // Section geometry & spacing
  const sections = [...document.querySelectorAll('#root header, #root main > section, #root main section, #root > div > footer')]
    .filter((v, i, a) => a.indexOf(v) === i && v.tagName !== 'ARTICLE')
    .map(s => { const cs = getComputedStyle(s); const inner = s.querySelector(':scope > div'); const ic = inner ? getComputedStyle(inner) : null; const r = s.getBoundingClientRect();
      return { id: s.id || (s.tagName === 'HEADER' ? 'header' : s.tagName === 'FOOTER' ? 'footer' : 'section:' + (s.querySelector('h2')?.textContent.trim().slice(0, 30) || '')),
        top: Math.round(r.top + scrollY), height: Math.round(r.height), bg: cs.backgroundColor,
        padding: [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft].join(' '),
        inner: ic ? { maxWidth: ic.maxWidth, width: Math.round(inner.getBoundingClientRect().width), padding: [ic.paddingTop, ic.paddingRight, ic.paddingBottom, ic.paddingLeft].join(' '), gap: ic.gap, display: ic.display, gridCols: ic.gridTemplateColumns } : null,
        borderTop: cs.borderTopWidth + ' ' + cs.borderTopColor, borderBottom: cs.borderBottomWidth + ' ' + cs.borderBottomColor };
    }).filter(s => !s.id.startsWith('section:') || s.height > 0);
  // Grids (column counts)
  const grids = [...document.querySelectorAll('#root .grid')].filter(visible).map(g => ({ section: sectionOf(g), cls: g.className.split(' ').filter(c => /grid-cols|gap/.test(c)).join(' '), columns: getComputedStyle(g).gridTemplateColumns.split(' ').length, colTemplate: getComputedStyle(g).gridTemplateColumns, gap: getComputedStyle(g).gap, children: g.children.length }));
  // Images
  const images = [...document.querySelectorAll('#root img')].map(img => { const r = img.getBoundingClientRect(); const s = getComputedStyle(img); const layer = img.closest('.hero-slide-layer');
    return { section: sectionOf(img), src: img.currentSrc || img.src, alt: img.alt.slice(0, 90), complete: img.complete, loaded: img.complete && img.naturalWidth > 0,
      natural: img.naturalWidth + 'x' + img.naturalHeight, naturalRatio: img.naturalHeight ? +(img.naturalWidth / img.naturalHeight).toFixed(3) : null,
      box: Math.round(r.width) + 'x' + Math.round(r.height), boxRatio: r.height ? +(r.width / r.height).toFixed(3) : null,
      objectFit: s.objectFit, objectPosition: s.objectPosition,
      role: layer ? (layer.classList.contains('hero-slide-active') ? 'hero-active' : 'hero-inactive') : img.parentElement.classList.contains('opacity-0') ? 'hover-alt-layer' : 'primary' };
  });
  const fallbacks = [...document.querySelectorAll('#root div[role=img]')].map(d => { const r = d.getBoundingClientRect(); return { section: sectionOf(d), alt: (d.getAttribute('aria-label') || '').slice(0, 90), label: d.textContent.trim().slice(0, 60), box: Math.round(r.width) + 'x' + Math.round(r.height), boxRatio: r.height ? +(r.width / r.height).toFixed(3) : null }; });
  // Colors in use
  const bgs = new Map(), fgs = new Map();
  for (const el of document.querySelectorAll('#root *')) { if (!visible(el)) continue; const s = getComputedStyle(el);
    if (s.backgroundColor !== 'rgba(0, 0, 0, 0)') bgs.set(s.backgroundColor, (bgs.get(s.backgroundColor) || 0) + 1);
    fgs.set(s.color, (fgs.get(s.color) || 0) + 1); }
  const fonts = ['Playfair', 'Poppins', 'Red Hat Mono', 'Material Symbols Outlined'].map(f => ({ family: f, available: document.fonts.check('16px "' + f + '"'), faces: [...document.fonts].filter(ff => ff.family.replace(/"/g,'') === f).map(ff => ff.weight + '/' + ff.style + ':' + ff.status).slice(0, 12) }));
  const de = document.documentElement;
  return {
    url: location.href, title: document.title, viewport: innerWidth + 'x' + innerHeight, dpr: devicePixelRatio,
    media: { hover: matchMedia('(hover: hover)').matches, pointerFine: matchMedia('(pointer: fine)').matches, reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches },
    pageHeight: de.scrollHeight, horizontalOverflow: de.scrollWidth > de.clientWidth ? (de.scrollWidth - de.clientWidth) : 0,
    overflowingElements: [...document.querySelectorAll('#root *')].filter(e => { const r = e.getBoundingClientRect(); return r.right > de.clientWidth + 1 && visible(e) && !e.closest('[class*=overflow-hidden]') && !e.closest('[class*=overflow-x]'); }).slice(0, 10).map(e => e.tagName.toLowerCase() + '.' + String(e.className).split(' ').slice(0, 4).join('.') + ' right=' + Math.round(e.getBoundingClientRect().right)),
    navVisible: { desktopNav: visible(document.querySelector('nav[aria-label="Primary navigation"]')), hamburger: visible(document.querySelector('[aria-label="Open navigation menu"]') || document.body), account: visible(document.querySelector('[aria-label=Account]')), wishlist: visible(document.querySelector('[aria-label^="Wishlist"]')) },
    serviceWorker: !!navigator.serviceWorker?.controller,
    scripts: [...document.querySelectorAll('script[type=module]')].map(s => s.src || 'inline'),
    fonts, sections, grids, images, fallbacks,
    typography: [...typo.values()].sort((a, b) => a.section.localeCompare(b.section)),
    colors: { backgrounds: [...bgs].sort((a, b) => b[1] - a[1]), text: [...fgs].sort((a, b) => b[1] - a[1]) },
  };
})()`;

// ---------- run ----------
const results = { capturedAt: new Date().toISOString(), baseUrl: BASE, chrome: version.Browser, viewports: {} };

for (const vp of VIEWPORTS) {
  console.log(`\n=== ${vp.name} ${vp.width}x${vp.height}`);
  netLog = new Map(); consoleLog = [];
  await send('Emulation.setDeviceMetricsOverride', { width: vp.width, height: vp.height, deviceScaleFactor: 1, mobile: vp.mobile });
  await send('Emulation.setTouchEmulationEnabled', { enabled: vp.mobile, maxTouchPoints: vp.mobile ? 5 : 1 });
  await send('Page.navigate', { url: `${BASE}/` });
  await sleep(1200);
  await waitForImages();
  await sleep(600);
  const loadMs = await evaluate('Math.round(performance.now())');

  // Initial above-the-fold state, untouched (autoplay still running, < 5.5s in where possible)
  await shot(vp, '00-initial-viewport', `Initial above-the-fold viewport (t≈${loadMs}ms after navigation start, autoplay running)`);

  // Freeze the hero autoplay so captures are deterministic, then return to slide 01
  await click(`document.querySelector('[aria-label="Pause campaign slideshow"]')`);
  await click(`document.querySelectorAll('[role=tablist][aria-label="Campaign slides"] [role=tab]')[0]`);
  await mouseAway();
  await sleep(1400);

  await scrollTop();
  await shot(vp, '00-full-page', 'Full page, hero slide 01, slideshow paused', { full: true });

  // Section crops
  for (const [id, label, expr] of SECTIONS) {
    await scrollTop();
    const rect = await docRect(expr);
    if (!rect || !rect.height) { console.log(`  ! missing ${id}`); continue; }
    await shot(vp, `section-${id}`, label, { clip: rect });
  }

  // Hero slides + mid-transition
  for (let i = 0; i < 3; i++) {
    await scrollTop();
    await click(`document.querySelectorAll('[role=tablist][aria-label="Campaign slides"] [role=tab]')[${i}]`);
    await sleep(1400);
    await shot(vp, `hero-slide-0${i + 1}`, `Hero slide 0${i + 1} (settled)`, { clip: await docRect(`document.getElementById('hero')`) });
  }
  await click(`document.querySelector('[aria-label="Next campaign slide"]')`); // 03 -> 01 wraps
  await sleep(320);
  await shot(vp, 'hero-transition-03-to-01-320ms', 'Hero transition 03→01 captured ~320ms after Next click (clip-path/opacity mid-flight)', { clip: await docRect(`document.getElementById('hero')`) });
  await sleep(1400);

  // Navigation states
  await scrollTop();
  if (vp.name === 'desktop') {
    const c = await viewportCenterOf(`[...document.querySelectorAll('nav[aria-label="Primary navigation"] a')].find(a => a.textContent.trim() === 'Shop')`);
    await mouseTo(c.x, c.y); await sleep(300);
    await shot(vp, 'nav-hover-shop', 'Desktop nav: hover on "Shop" link', { clip: await docRect(`document.querySelector('header')`) });
    await mouseAway();
    await scrollToEl(`document.getElementById('featured')`, 60); await sleep(500);
    await shot(vp, 'nav-active-shop-on-scroll', 'Sticky header over content; "Shop" active while #featured in view');
    await scrollToEl(`document.getElementById('story')`, 60); await sleep(500);
    await shot(vp, 'nav-active-about-on-scroll', 'Sticky header; "About" active while #story in view');
  } else {
    await click(`document.querySelector('[aria-label="Open navigation menu"]')`); await sleep(400);
    await shot(vp, 'nav-mobile-menu-open', 'Mobile/tablet navigation menu expanded');
    await click(`document.querySelector('[aria-label="Close navigation menu"]')`); await sleep(300);
    await scrollToEl(`document.getElementById('featured')`, 60); await sleep(500);
    await shot(vp, 'nav-sticky-on-scroll', 'Sticky header over Featured content');
  }

  // Product hover (hover-capable viewport only), plus collection + lookbook hover
  const firstCard = `document.querySelector('#featured article') || document.querySelector('[aria-label^="View details for"]').closest('div.group, article')`;
  await scrollToEl(firstCard, 110); await mouseAway(); await sleep(700);
  await shot(vp, 'product-card-rest', 'Featured product cards at rest');
  if (vp.name === 'desktop') {
    let c = await viewportCenterOf(`document.querySelector('[aria-label^="View details for"]')`);
    await mouseTo(c.x, c.y); await sleep(900);
    await shot(vp, 'product-card-hover', 'Featured product card hover (first card: scale 1.03 + alt-image crossfade + border)');
    await mouseAway();
    c = await viewportCenterOf(`document.querySelectorAll('[aria-label^="View details for"]')[2]`);
    await mouseTo(c.x, c.y); await sleep(900);
    await shot(vp, 'product-card-hover-3rd', 'Featured product card hover (third card)');
    await mouseAway();
    await scrollToEl(`document.getElementById('collections')`, 90); await sleep(400);
    c = await viewportCenterOf(`document.querySelector('#collections a, #collections button')`);
    await mouseTo(c.x, c.y); await sleep(900);
    await shot(vp, 'collection-card-hover', 'Collections: Women card hover (image scale + arrow nudge)');
    await mouseAway();
    await scrollToEl(`document.querySelector('[aria-label^="Inspect "]')`, 200); await sleep(400);
    c = await viewportCenterOf(`document.querySelector('[aria-label^="Inspect "]')`);
    await mouseTo(c.x, c.y); await sleep(900);
    await shot(vp, 'lookbook-tile-hover', 'Social lookbook tile hover (caption gradient reveal)');
    await mouseAway(); await sleep(300);
  }

  // Product modal
  await click(`document.querySelector('[aria-label^="View details for"]')`); await sleep(700);
  await shot(vp, 'modal-product', 'Product modal (first product: Bonded Technical Trench Coat)');
  if (await scrollDialogToBottom()) { await sleep(300); await shot(vp, 'modal-product-scrolled', 'Product modal scrolled to bottom'); }
  await escape(); await sleep(400);

  // Bag drawer
  await click(`document.querySelector('[aria-label^="Shopping bag with"]')`); await sleep(700);
  await shot(vp, 'drawer-bag', 'Shopping bag drawer (2 pre-populated items)');
  if (await scrollDialogToBottom()) { await sleep(300); await shot(vp, 'drawer-bag-scrolled', 'Shopping bag drawer scrolled to bottom'); }
  await escape(); await sleep(400);

  // Wishlist drawer (header button on ≥sm, mobile menu otherwise)
  const wishOk = await evaluate(`(() => { const b = document.querySelector('header [aria-label^="Wishlist"]'); return !!b && b.getBoundingClientRect().width > 0; })()`);
  if (wishOk) await click(`document.querySelector('header [aria-label^="Wishlist"]')`);
  else { await click(`document.querySelector('[aria-label="Open navigation menu"]')`); await sleep(300); await click(`[...document.querySelectorAll('header button')].find(b => b.textContent.trim().startsWith('Wishlist'))`); }
  await sleep(700);
  await shot(vp, 'drawer-wishlist', `Wishlist drawer (opened via ${wishOk ? 'header icon' : 'mobile menu'})`);
  await escape(); await sleep(400);

  // Secondary overlays
  await click(`document.querySelector('[aria-label="Search catalog"]')`); await sleep(700);
  await shot(vp, 'modal-search', 'Search modal'); await escape(); await sleep(400);
  const accOk = await evaluate(`(() => { const b = document.querySelector('header [aria-label=Account]'); return !!b && b.getBoundingClientRect().width > 0; })()`);
  if (accOk) await click(`document.querySelector('header [aria-label=Account]')`);
  else { await click(`document.querySelector('[aria-label="Open navigation menu"]')`); await sleep(300); await click(`[...document.querySelectorAll('header button')].find(b => b.textContent.trim() === 'Clientele')`); }
  await sleep(700);
  await shot(vp, 'drawer-account', 'Clientele account drawer'); await escape(); await sleep(400);
  await click(`document.querySelector('[aria-label^="Inspect "]')`); await sleep(700);
  await shot(vp, 'modal-lookbook', 'Lookbook modal (first social look)'); await escape(); await sleep(400);

  // Quick-add toast (mutates bag count, so last)
  await scrollToEl(firstCard, 110); await sleep(300);
  await click(`[...document.querySelectorAll('#featured button')].find(b => /quick add/i.test(b.textContent))`); await sleep(500);
  await shot(vp, 'toast-quick-add', 'Quick Add toast + bag badge increment');
  await sleep(2800);

  // Measurements at rest (reload for clean state)
  await send('Page.navigate', { url: `${BASE}/` });
  await sleep(1200); await waitForImages(); await sleep(500);
  await click(`document.querySelector('[aria-label="Pause campaign slideshow"]')`);
  await scrollTop(); await sleep(300);
  const data = await evaluate(MEASURE);
  data.network = [...netLog.values()].filter((e) => e.type === 'Image' || /\.(webp|png|jpe?g|avif|gif|svg)(\?|$)/i.test(e.url || '') || /googleusercontent/.test(e.url || ''));
  data.networkFailures = [...netLog.values()].filter((e) => e.failed || (e.status && e.status >= 400));
  data.console = consoleLog;
  results.viewports[vp.name] = data;
}

// ---------- freshness verification ----------
// M3 adaptation: Next.js does not serve source modules; verify against the server-rendered HTML of / instead.
const servedData = await (await fetch(`${BASE}/`)).text();
const diskImages = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : diskImages.push(p); } })(path.join(REPO, 'public/images'));
const imageChecks = [];
for (const p of diskImages) {
  const rel = '/' + path.relative(path.join(REPO, 'public'), p).replace(/\\/g, '/');
  const buf = Buffer.from(await (await fetch(BASE + rel)).arrayBuffer());
  imageChecks.push({ path: rel, diskBytes: fs.statSync(p).size, servedBytes: buf.length, identical: buf.equals(fs.readFileSync(p)) });
}
results.verification = {
  servedModuleHasLocalHeroPaths: ['/images/hero/hero-01-architectural-form.webp', '/images/hero/hero-02-street-culture.webp', '/images/hero/hero-03-edition-04.webp'].every((s) => servedData.includes(s)),
  servedModuleHasLocalCollectionPaths: servedData.includes('/images/collections/collection-women.webp'),
  servedModuleHasTrenchLocalPath: servedData.includes('/images/products/bonded-trench-coat/primary.webp'),
  imageChecks,
};
results.manifest = manifest;
fs.writeFileSync(path.join(HERE, 'baseline-data.json'), JSON.stringify(results, null, 2));
console.log('\nDone. Screenshots:', manifest.length);
ws.close();
chrome.kill();
await sleep(500);
try { fs.rmSync(PROFILE, { recursive: true, force: true }); } catch {}
process.exit(0);
