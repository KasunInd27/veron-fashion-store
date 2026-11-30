// M3 functional interaction checks — dependency-free (Node 22 + Chrome DevTools Protocol).
// Exercises the stateful flows that capture.mjs / integration-checks.mjs only photograph.
// Usage: node functional-checks.mjs [baseUrl] [label]   Writes functional-<label>.json next to this file only.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const BASE = process.argv[2] || 'http://127.0.0.1:3000';
const LABEL = process.argv[3] || 'prod';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PORT = 9351;
const PROFILE = fs.mkdtempSync(path.join(os.tmpdir(), 'veron-m3-func-'));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE}`, '--hide-scrollbars',
  '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--force-color-profile=srgb', 'about:blank'], { stdio: 'ignore' });
let target;
for (let i = 0; i < 60; i++) { try { target = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json(); break; } catch { await sleep(250); } }
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let seq = 0; const pending = new Map(); let consoleLog = [];
ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { const { resolve, reject } = pending.get(m.id); pending.delete(m.id); m.error ? reject(new Error(m.error.message)) : resolve(m.result); return; }
  const p = m.params;
  if (m.method === 'Runtime.consoleAPICalled') consoleLog.push(`${p.type}: ${p.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 300)}`);
  if (m.method === 'Runtime.exceptionThrown') consoleLog.push(`exception: ${(p.exceptionDetails.exception?.description || p.exceptionDetails.text).slice(0, 300)}`);
  if (m.method === 'Log.entryAdded') consoleLog.push(`log:${p.entry.level}: ${p.entry.text} ${p.entry.url || ''}`.slice(0, 300));
};
const send = (method, params = {}) => new Promise((resolve, reject) => { const id = ++seq; pending.set(id, { resolve, reject }); ws.send(JSON.stringify({ id, method, params })); });
const ev = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
await send('Page.enable'); await send('Runtime.enable'); await send('Log.enable');

const results = [];
const check = (name, ok, detail) => { results.push({ name, ok: !!ok, detail }); console.log(`${ok ? '  ✓' : '  ✗'} ${name}${detail !== undefined ? ' — ' + JSON.stringify(detail) : ''}`); };
// DOM helpers (run in page)
const H = `const $=(s)=>document.querySelector(s), $$=(s)=>[...document.querySelectorAll(s)];
  const txt=(el)=>{const c=el.cloneNode(true); c.querySelectorAll('.material-symbols-outlined').forEach(i=>i.remove()); return c.textContent.trim().replace(/\\s+/g,' ');};
  const btn=(t,root=document)=>[...root.querySelectorAll('button,a')].find(b=>txt(b)===t);
  const dlg=(l)=>document.querySelector('[role=dialog][aria-label="'+l+'"]');`;
const run = (body) => ev(`(async()=>{${H}${body}})()`);
const click = (expr) => run(`const el=(${expr}); if(!el) throw new Error('not found: ${expr.replace(/'/g, '')}'); el.click(); return true;`);
const escape = () => run(`window.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'})); return true;`);
async function setViewport(w, h, mobile) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile });
  await send('Emulation.setTouchEmulationEnabled', { enabled: mobile });
}
async function load() {
  consoleLog = [];
  await send('Page.navigate', { url: BASE });
  for (let i = 0; i < 100; i++) { if ((await ev('document.readyState')) === 'complete') break; await sleep(100); }
  await ev('document.fonts.ready.then(()=>true)'); await sleep(1000);
}
const mouse = (x, y) => send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
const heroIndex = () => run(`return $$('[role=tablist][aria-label="Campaign slides"] [role=tab]').findIndex(t=>t.getAttribute('aria-selected')==='true');`);

// ---------------- Desktop ----------------
await setViewport(1440, 900, false);
await load();
await mouse(1000, 8); // pointer away from the hero: empty strip of the sticky header

// Hero autoplay cadence (single advance per 5.5 s interval; no double advance under StrictMode in dev)
{
  const seen = []; const t0 = Date.now(); let last = await heroIndex(); seen.push({ t: 0, idx: last });
  while (Date.now() - t0 < 12500) { await sleep(100); const i = await heroIndex(); if (i !== last) { seen.push({ t: Date.now() - t0, idx: i }); last = i; } }
  const steps = seen.slice(1).map((s, k) => ({ from: seen[k].idx, to: s.idx, dt: k ? s.t - seen[k].t : null }));
  check('hero: auto-advance steps by exactly one slide', steps.length >= 2 && steps.every((s) => s.to === (s.from + 1) % 3), seen);
  const gaps = steps.map((s) => s.dt).filter((d) => d !== null);
  check('hero: interval ≈ 5.5 s (±300 ms)', gaps.length >= 1 && gaps.every((d) => Math.abs(d - 5500) <= 300), gaps);
}
// Hover pauses autoplay
{
  const c = await run(`const r=$('#hero').getBoundingClientRect(); return {x:r.left+r.width/2,y:Math.max(r.top+60,60)};`);
  await mouse(c.x, c.y); const before = await heroIndex(); await sleep(6500); const after = await heroIndex();
  check('hero: hover pauses autoplay', before === after, { before, after });
  await mouse(1000, 8);
}
// Pause button
{
  await click(`$('[aria-label="Pause campaign slideshow"]')`); await sleep(200);
  const label = await run(`return !!$('[aria-label="Resume campaign slideshow"]') && btn('Paused')!==undefined || $('[aria-label="Resume campaign slideshow"]').textContent.includes('Paused');`);
  const before = await heroIndex(); await sleep(6200); const after = await heroIndex();
  check('hero: pause button stops autoplay and relabels', label && before === after, { before, after });
  await click(`$('[aria-label="Resume campaign slideshow"]')`);
  await click(`$('[aria-label="Pause campaign slideshow"]')`); // keep paused for the rest
  await click(`$$('[role=tablist][aria-label="Campaign slides"] [role=tab]')[2]`); await sleep(500);
  const t = await run(`return { idx: $$('[role=tablist][aria-label="Campaign slides"] [role=tab]').findIndex(t=>t.getAttribute('aria-selected')==='true'), h1: $('h1').textContent };`);
  await click(`$('[aria-label="Next campaign slide"]')`); await sleep(500);
  const w = await run(`return $$('[role=tablist][aria-label="Campaign slides"] [role=tab]').findIndex(t=>t.getAttribute('aria-selected')==='true');`);
  await click(`$('[aria-label="Previous campaign slide"]')`); await sleep(500);
  const p = await run(`return $$('[role=tablist][aria-label="Campaign slides"] [role=tab]').findIndex(t=>t.getAttribute('aria-selected')==='true');`);
  check('hero: tab 03, next wraps to 01, previous wraps to 03', t.idx === 2 && w === 0 && p === 2, { tab: t, next: w, prev: p });
}
// Featured catalogue: counts, filters, show all
{
  const count = () => run(`return $('#featured span.tabular-nums').textContent.trim();`);
  const sel = () => run(`return $$('#featured [role=tab]').filter(t=>t.getAttribute('aria-selected')==='true').map(t=>t.textContent.trim());`);
  const c0 = await count();
  await click(`btn('Shop All Pieces')`); await sleep(200); const c1 = await count();
  await click(`btn('Show Curated 4')`); await sleep(200); const c2 = await count();
  check('catalogue: curated 4 → all 6 → curated 4', c0 === '4 Pieces' && c1 === '6 Pieces' && c2 === '4 Pieces', [c0, c1, c2]);
  await click(`$$('#featured [role=tab]').find(t=>t.textContent.trim()==='Men')`); await sleep(200);
  check('catalogue: Men tab selected', JSON.stringify(await sel()) === '["Men"]', await sel());
  await click(`[...$$('nav[aria-label="Primary navigation"] a')].find(a=>a.textContent.trim()==='Women')`); await sleep(900);
  const nav = await run(`return { sel: $$('#featured [role=tab]').filter(t=>t.getAttribute('aria-selected')==='true').map(t=>t.textContent.trim()), featuredTop: Math.round($('#featured').getBoundingClientRect().top) };`);
  check('nav: Women link filters + scrolls to #featured', JSON.stringify(nav.sel) === '["Women"]' && Math.abs(nav.featuredTop) < 120, nav);
  await click(`$('#collections a')`); await sleep(900);
  check('collections: Women card sets Women filter', JSON.stringify(await sel()) === '["Women"]', await sel());
  await click(`$('#trending a')`); await sleep(900);
  const chip = await run(`return (btn('Capsule: monolith')||[...$$('#featured button')].find(b=>b.textContent.includes('Capsule:')))?.textContent.trim() || null;`);
  check('trending: capsule card applies capsule chip', !!chip && chip.startsWith('Capsule:'), chip);
  await click(`[...$$('#featured button')].find(b=>b.textContent.includes('Capsule:'))`); await sleep(200);
  await click(`$$('#featured [role=tab]').find(t=>t.textContent.trim()==='All')`); await sleep(200);
}
// Card swatch, wishlist toggle, quick add + toast
{
  const sw = await run(`const g=$('#featured article [role=group][aria-label="Color variations"]'); const b=g.querySelectorAll('button')[1]; b.click(); await new Promise(r=>setTimeout(r,150)); return { pressed: b.getAttribute('aria-pressed'), name: b.getAttribute('aria-label'), meta: $('#featured article p').textContent };`);
  check('card: swatch selection updates aria-pressed + colour text', sw.pressed === 'true' && sw.meta.includes(sw.name.split(' ').pop()), sw);
  const w0 = await run(`return $('header [aria-label^="Wishlist"]').getAttribute('aria-label');`);
  await click(`$('#featured article [aria-label^="Add "][aria-label$="to wishlist"]')`); await sleep(150);
  const w1 = await run(`return $('header [aria-label^="Wishlist"]').getAttribute('aria-label');`);
  check('card: wishlist toggle increments header count', w0 === 'Wishlist (1 saved)' && w1 === 'Wishlist (2 saved)', [w0, w1]);
  const b0 = await run(`return $('[aria-label^="Shopping bag with"]').getAttribute('aria-label');`);
  await click(`btn('Quick Add', $('#featured article'))`); await sleep(200);
  const b1 = await run(`return { bag: $('[aria-label^="Shopping bag with"]').getAttribute('aria-label'), toast: $('[role=status]')?.textContent.trim() };`);
  check('card: Quick Add increments bag + shows toast', b0 === 'Shopping bag with 2 items' && b1.bag === 'Shopping bag with 3 items' && /added to bag/.test(b1.toast || ''), { b0, ...b1 });
  await click(`btn('View Bag')`); await sleep(300);
  check('toast: View Bag opens the bag drawer', await run(`return !!dlg('Shopping Bag');`));
  await escape(); await sleep(200);
}
// Bag: quantities, totals, checkout, account
{
  await click(`$('[aria-label^="Shopping bag with"]')`); await sleep(300);
  const t0 = await run(`return dlg('Shopping Bag').querySelector('h2').textContent.trim();`);
  await click(`dlg('Shopping Bag').querySelector('[aria-label^="Increase quantity of"]')`); await sleep(150);
  const t1 = await run(`return dlg('Shopping Bag').querySelector('h2').textContent.trim();`);
  await click(`dlg('Shopping Bag').querySelector('[aria-label^="Decrease quantity of"]')`); await sleep(150);
  await click(`btn('Remove', dlg('Shopping Bag'))`); await sleep(150);
  const t2 = await run(`return dlg('Shopping Bag').querySelector('h2').textContent.trim();`);
  check('bag: + / − / Remove update the count', t0 === 'Your Selection (3)' && t1 === 'Your Selection (4)' && t2 === 'Your Selection (2)', [t0, t1, t2]);
  await click(`btn('Proceed to Checkout', dlg('Shopping Bag'))`); await sleep(200);
  const step = await run(`return dlg('Shopping Bag').querySelector('h2').textContent.trim();`);
  await run(`const d=dlg('Shopping Bag'); const set=(el,v)=>{const s=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set; s.call(el,v); el.dispatchEvent(new Event('input',{bubbles:true}));};
    [...d.querySelectorAll('input')].forEach((i)=>set(i, i.type==='email'?'qa@example.com':'QA Test')); return true;`);
  await click(`btn('Confirm Order', dlg('Shopping Bag'))`); await sleep(300);
  const conf = await run(`const d=dlg('Shopping Bag'); return { h2: d.querySelector('h2').textContent.trim(), order: (d.textContent.match(/VRN-\\d{4}/)||[])[0], bag: $('[aria-label^="Shopping bag with"]').getAttribute('aria-label') };`);
  check('checkout: form → confirmation, bag emptied', step === 'Delivery Details' && conf.h2 === 'Dispatch Scheduled' && !!conf.order && conf.bag === 'Shopping bag with 0 items', { step, ...conf });
  await escape(); await sleep(200);
  await click(`$('header [aria-label="Account"]')`); await sleep(300);
  const acct = await run(`return dlg('Clientele Account').textContent;`);
  check('account: new order listed above seeded VRN-3819', acct.includes(conf.order) && acct.includes('VRN-3819') && acct.indexOf(conf.order) < acct.indexOf('VRN-3819'), conf.order);
  await escape(); await sleep(200);
}
// Wishlist drawer: move to bag
{
  await click(`$('header [aria-label^="Wishlist"]')`); await sleep(300);
  const n0 = await run(`return [...dlg('Saved Wishlist').querySelectorAll('button')].filter(b=>b.textContent.trim()==='Move to Bag').length;`);
  await click(`btn('Move to Bag', dlg('Saved Wishlist'))`); await sleep(200);
  const r = await run(`return { left: [...dlg('Saved Wishlist').querySelectorAll('button')].filter(b=>b.textContent.trim()==='Move to Bag').length, bag: $('[aria-label^="Shopping bag with"]').getAttribute('aria-label') };`);
  check('wishlist: Move to Bag moves one item', n0 === 2 && r.left === 1 && r.bag === 'Shopping bag with 1 items', { n0, ...r });
  await escape(); await sleep(200);
}
// Product modal
{
  await click(`$('[aria-label^="View details for"]')`); await sleep(400);
  const name = await run(`return $('[role=dialog][aria-modal=true]').getAttribute('aria-label');`);
  const d = `$('[role=dialog][aria-label="${'${name}'}"]')`;
  const m = await run(`const d=$('[role=dialog][aria-modal=true]'); const sizes=[...d.querySelectorAll('button')].filter(b=>/^(XS|S|M|L|XL)$/.test(b.textContent.trim()));
    const big=sizes.find(b=>b.textContent.trim()==='L'); big&&big.click(); await new Promise(r=>setTimeout(r,100));
    btn('Detail',d).click(); await new Promise(r=>setTimeout(r,150)); const detailSrc=d.querySelector('img')?.getAttribute('src');
    btn('Front',d).click(); await new Promise(r=>setTimeout(r,150)); const frontSrc=d.querySelector('img')?.getAttribute('src');
    return { sizes: sizes.map(b=>b.textContent.trim()), detailSrc, frontSrc };`);
  check('product modal: Front/Detail swap images', /detail\.webp$/.test(m.detailSrc || '') && /primary\.webp$/.test(m.frontSrc || ''), { name, ...m });
  const b0 = await run(`return $('[aria-label^="Shopping bag with"]').getAttribute('aria-label');`);
  await click(`btn('Add to Bag', $('[role=dialog][aria-modal=true]'))`); await sleep(200);
  const b1 = await run(`return { bag: $('[aria-label^="Shopping bag with"]').getAttribute('aria-label'), modalOpen: !!$('[aria-label="Close product details"]') };`);
  // Existing behaviour (DrawersAndModals.tsx): Add to Bag calls onAddToBag then onClose.
  check('product modal: Add to Bag increments bag and closes modal', b0 === 'Shopping bag with 1 items' && b1.bag === 'Shopping bag with 2 items' && !b1.modalOpen, { b0, ...b1 });
  await click(`$('[aria-label^="View details for"]')`); await sleep(400);
  await click(`$('[aria-label="Close product details"]')`); await sleep(200);
  check('product modal: close button closes', await run(`return !$('[aria-label="Close product details"]');`));
}
// Search
{
  await click(`$('[aria-label="Search catalog"]')`); await sleep(300);
  const type = (q) => run(`const i=dlg('Search Catalog').querySelector('input'); const s=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set; s.call(i,${JSON.stringify(q)}); i.dispatchEvent(new Event('input',{bubbles:true})); await new Promise(r=>setTimeout(r,150));
    const d=dlg('Search Catalog'); return { results: d.querySelectorAll('.grid > button').length, empty: d.textContent.includes('No pieces match'), focused: document.activeElement===i };`);
  const all = await type(''); const trench = await type('trench'); const silk = await type('silk'); const none = await type('zzz');
  check('search: autofocus, "" → 6, "trench" → 1, "zzz" → empty state', all.focused && all.results === 6 && trench.results === 1 && silk.results >= 1 && none.results === 0 && none.empty, { all, trench, silk, none });
  await type('trench'); await click(`dlg('Search Catalog').querySelector('.grid > button')`); await sleep(400);
  check('search: selecting a result opens its product modal', await run(`return $('[role=dialog][aria-modal=true]')?.getAttribute('aria-label')||null;`) !== null);
  await escape(); await sleep(200);
}
// Lookbook
{
  await click(`$('[aria-label^="Inspect "]')`); await sleep(400);
  const open = await run(`return !!dlg('Editorial Look');`);
  await click(`btn('Shop This Piece', dlg('Editorial Look'))`); await sleep(400);
  const prod = await run(`return { look: !!dlg('Editorial Look'), product: $('[role=dialog][aria-modal=true]')?.getAttribute('aria-label')||null };`);
  check('lookbook: tile opens look; Shop This Piece opens product modal', open && !prod.look && !!prod.product, prod);
  await escape(); await sleep(200);
}
// Footer: support modal + currency
{
  await click(`[...$$('footer button')].find(b=>/shipping/i.test(b.textContent))`); await sleep(300);
  const sup = await run(`return !!$('[aria-label="Close support notice"]');`);
  await click(`btn('Close')`); await sleep(200);
  check('footer: support link opens and closes support notice', sup && (await run(`return !$('[aria-label="Close support notice"]');`)));
  const price = () => run(`return $('#featured article span.tabular-nums').textContent.trim();`);
  const setCur = (c) => run(`const s=$('#region-currency-select'); const set=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value').set; set.call(s,'${'${c}'}'.replace('$'+'{c}','${'${c}'}')); return true;`);
  const pick = (c) => run(`const s=$('#region-currency-select'); const set=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value').set; set.call(s,${JSON.stringify(c)}); s.dispatchEvent(new Event('change',{bubbles:true})); await new Promise(r=>setTimeout(r,150)); return $('#featured article span.tabular-nums').textContent.trim();`);
  void setCur;
  const usd = await price(); const eur = await pick('EUR'); const krw = await pick('KRW'); const back = await pick('USD');
  check('currency: $680 → €626 → ₩938,400 → $680 (first card)', usd === '$680' && eur === '€626' && krw === '₩938,400' && back === '$680', [usd, eur, krw, back]);
}
// Atelier finishes + tilt
{
  const r = await run(`const g=$('#immersive-3d [role=group][aria-label="3D material finish"]'); const bs=[...g.querySelectorAll('button')]; const out=[];
    for (const b of bs) { b.click(); await new Promise(r=>setTimeout(r,120)); out.push({ name:b.textContent.trim(), pressed: bs.map(x=>x.getAttribute('aria-pressed')).join(','), mesh: !!$('#immersive-3d pattern#mesh-grid') }); }
    bs[0].click(); return out;`);
  check('atelier: each finish toggles aria-pressed; mesh only on Mesh Study', r.length === 3 && r[0].pressed === 'true,false,false' && r[1].pressed === 'false,true,false' && r[2].pressed === 'false,false,true' && !r[0].mesh && !r[1].mesh && r[2].mesh, r);
  await run(`$('#immersive-3d').scrollIntoView(); return true;`); await sleep(400);
  const c = await run(`const s=$('#immersive-3d .tilt-surface'); const r=s.getBoundingClientRect(); return {x:r.left+r.width*0.8,y:r.top+r.height*0.2};`);
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: c.x, y: c.y }); await sleep(700);
  const tf = await run(`return $('#immersive-3d .tilt-surface > div.relative').style.transform;`);
  check('atelier: pointer move tilts the sculpture', /rotateY\((?!0deg)/.test(tf) && /scale\(1\.02\)/.test(tf), tf);
}
// Newsletter
{
  await run(`const i=$('#newsletter-email'); const s=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set; s.call(i,'qa@example.com'); i.dispatchEvent(new Event('input',{bubbles:true})); return true;`);
  await click(`$('#newsletter-email').form.querySelector('button[type=submit]')`); await sleep(200);
  const msg = await run(`return [...$$('[role=status]')].map(s=>s.textContent.trim()).find(t=>t.includes('registered'))||null;`);
  check('newsletter: submit shows confirmation + clears input', !!msg && (await run(`return $('#newsletter-email').value;`)) === '', msg);
}
// Escape closes any overlay
{
  await click(`$('[aria-label="Search catalog"]')`); await sleep(200); await escape(); await sleep(200);
  check('escape: closes open overlay', await run(`return !$('[role=dialog][aria-modal=true]');`));
}
const desktopConsole = consoleLog.slice();

// ---------------- Tablet: mobile menu ----------------
await setViewport(768, 1024, true);
await load();
{
  const toggle = `$('[aria-label="Open navigation menu"],[aria-label="Close navigation menu"]')`;
  const e0 = await run(`return ${toggle}.getAttribute('aria-expanded');`);
  await click(toggle); await sleep(250);
  const open = await run(`return { exp: ${toggle}.getAttribute('aria-expanded'), menu: !!$('nav[aria-label="Mobile navigation"]') };`);
  await click(`[...$$('nav[aria-label="Mobile navigation"] a')].find(a=>a.textContent.trim()==='Men')`); await sleep(2500); // let smooth scroll settle
  const after = await run(`return { menu: !!$('nav[aria-label="Mobile navigation"]'), sel: $$('#featured [role=tab]').filter(t=>t.getAttribute('aria-selected')==='true').map(t=>t.textContent.trim()), top: Math.round($('#featured').getBoundingClientRect().top) };`);
  // Pre-existing Vite behaviour: the scroll target is computed while the expanded menu still pushes content down, so the page settles past #featured by about the menu height. Recorded (after.top) and compared across Vite vs Next in the M3 report; not asserted.
  check('mobile menu (768): opens; Men link closes it and applies the filter', e0 === 'false' && open.exp === 'true' && open.menu && !after.menu && JSON.stringify(after.sel) === '["Men"]', { e0, open, after });
}
const tabletConsole = consoleLog.slice();
// ---------------- Mobile: menu + overflow ----------------
await setViewport(375, 812, true);
await load();
{
  await click(`$('[aria-label="Open navigation menu"]')`); await sleep(250);
  const r = await run(`return { menu: !!$('nav[aria-label="Mobile navigation"]'), overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth };`);
  await click(`$('[aria-label="Close navigation menu"]')`); await sleep(250);
  check('mobile menu (375): toggles without horizontal overflow', r.menu && r.overflow === 0 && (await run(`return !$('nav[aria-label="Mobile navigation"]');`)), r);
}
const mobileConsole = consoleLog.slice();

const errors = [...desktopConsole, ...tabletConsole, ...mobileConsole].filter((l) => /error|exception|hydrat|did not match|warning/i.test(l) && !/favicon\.ico/.test(l));
check('console: no errors, exceptions or hydration warnings (favicon 404 excluded)', errors.length === 0, errors);

const summary = { total: results.length, passed: results.filter((r) => r.ok).length, failed: results.filter((r) => !r.ok).map((r) => r.name) };
fs.writeFileSync(path.join(HERE, `functional-${LABEL}.json`), JSON.stringify({ capturedAt: new Date().toISOString(), baseUrl: BASE, label: LABEL, summary, results, console: { desktop: desktopConsole, tablet: tabletConsole, mobile: mobileConsole } }, null, 2));
console.log(`\n${summary.passed}/${summary.total} functional checks passed`);
ws.close(); chrome.kill();
