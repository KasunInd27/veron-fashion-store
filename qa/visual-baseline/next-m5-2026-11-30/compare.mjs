// M5: exact structural comparison of this folder's baseline-data.json against a reference folder
// (read-only). Usage: node compare.mjs <ref-folder-name>  (default next-2026-11-30). Writes comparison-to-<ref>.json here only.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REF = process.argv[2] || 'next-2026-11-30';
const load = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const m0 = load(path.join(HERE, '..', REF, 'baseline-data.json'));
const now = load(path.join(HERE, 'baseline-data.json'));
const m0i = load(path.join(HERE, '..', REF, 'integration-data.json'));
const nowi = load(path.join(HERE, 'integration-data.json'));

// Deterministic layout/style data: must be exactly equal.
const EXACT = ['url', 'title', 'viewport', 'dpr', 'media', 'pageHeight', 'horizontalOverflow', 'overflowingElements',
  'navVisible', 'serviceWorker', 'fonts', 'sections', 'grids', 'images', 'fallbacks', 'typography', 'colors'];
// Expected to differ between a Vite dev server and a Next.js production server; reported, not gated.
const INFO = ['scripts', 'console', 'network', 'networkFailures'];

function diffPaths(a, b, p = '', out = []) {
  if (out.length > 50) return out;
  if (typeof a !== typeof b || Array.isArray(a) !== Array.isArray(b) || a === null || b === null || typeof a !== 'object') {
    if (JSON.stringify(a) !== JSON.stringify(b)) out.push({ path: p, m0: a, next: b });
    return out;
  }
  if (Array.isArray(a) && a.length !== b.length) out.push({ path: `${p}.length`, m0: a.length, next: b.length });
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) diffPaths(a[k], b[k], `${p}.${k}`, out);
  return out;
}

const report = { generatedAt: new Date().toISOString(), exactFields: EXACT, viewports: {} };
let totalExactDiffs = 0;
for (const vp of ['desktop', 'tablet', 'mobile']) {
  const a = m0.viewports[vp], b = now.viewports[vp];
  const exact = {};
  for (const f of EXACT) { const d = diffPaths(a[f], b[f], f); exact[f] = d.length ? d : 'identical'; totalExactDiffs += d.length; }
  const info = {
    scripts: { m0: a.scripts, next: b.scripts },
    consoleM0: a.console, consoleNext: b.console,
    networkFailuresM0: a.networkFailures.map((e) => `${e.status ?? e.errorText} ${e.url}`),
    networkFailuresNext: b.networkFailures.map((e) => `${e.status ?? e.errorText} ${e.url}`),
    imageRequestsM0: a.network.length, imageRequestsNext: b.network.length,
    remoteImageRequestsNext: b.network.filter((e) => !/^http:\/\/127\.0\.0\.1:3000\//.test(e.url || '')).map((e) => e.url),
  };
  report.viewports[vp] = { pageHeight: { m0: a.pageHeight, next: b.pageHeight }, images: `${b.images.filter((i) => i.complete && i.loaded).length}/${b.images.length}`, fallbacks: b.fallbacks.length, exact, info };
}
report.integration = { m0: m0i.summary, next: nowi.summary,
  perViewport: Object.fromEntries(['desktop', 'tablet', 'mobile'].map((v) => [v, `${nowi.checks.filter((c) => c.viewport === v && c.ok).length}/${nowi.checks.filter((c) => c.viewport === v).length}`])),
  alphaEqual: JSON.stringify(m0i.viewports.desktop.alpha) === JSON.stringify(nowi.viewports.desktop.alpha) };
report.verification = now.verification && { servedHtmlHasLocalHeroPaths: now.verification.servedModuleHasLocalHeroPaths, servedHtmlHasLocalCollectionPaths: now.verification.servedModuleHasLocalCollectionPaths, servedHtmlHasTrenchLocalPath: now.verification.servedModuleHasTrenchLocalPath, servedImagesByteIdentical: `${now.verification.imageChecks.filter((c) => c.identical).length}/${now.verification.imageChecks.length}` };
report.totalExactDiffs = totalExactDiffs;
fs.writeFileSync(path.join(HERE, `comparison-to-${REF}.json`), JSON.stringify(report, null, 2));
console.log(JSON.stringify({ totalExactDiffs, perViewport: Object.fromEntries(Object.entries(report.viewports).map(([k, v]) => [k, { pageHeight: v.pageHeight, images: v.images, fallbacks: v.fallbacks, differingFields: Object.entries(v.exact).filter(([, d]) => d !== 'identical').map(([f, d]) => `${f} (${d.length})`) }])), integration: report.integration, verification: report.verification }, null, 2));
