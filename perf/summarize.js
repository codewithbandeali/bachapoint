// node perf/summarize.js <label>  -> prints a markdown table of Lighthouse metrics
const fs = require('fs');
const label = process.argv[2];
const rows = [];
const v0 = j => j.audits?.['cumulative-layout-shift']?.numericValue === undefined;
for (const page of ['home', 'collection', 'product']) for (const form of ['mobile', 'desktop']) {
  const f = `perf/lh-raw/${label}-${page}-${form}.json`;
  if (!fs.existsSync(f)) continue;
  const j = JSON.parse(fs.readFileSync(f, 'utf8'));
  if (!j.audits || j.runtimeError || v0(j)) { rows.push(`| ${page} | ${form} | run failed | | | | | | | |`); continue; }
  const a = j.audits, v = k => a[k]?.numericValue;
  const s = ms => (ms / 1000).toFixed(2) + 's';
  const reqs = a['network-requests']?.details?.items?.length ?? '?';
  rows.push(`| ${page} | ${form} | ${Math.round(j.categories.performance.score * 100)} | ${s(v('largest-contentful-paint'))} | ${s(v('first-contentful-paint'))} | ${Math.round(v('total-blocking-time'))}ms | ${v('cumulative-layout-shift').toFixed(3)} | ${s(a['server-response-time'].numericValue)} | ${(v('total-byte-weight') / 1024).toFixed(0)} KB | ${reqs} |`);
}
console.log('| Page | Device | Perf | LCP | FCP | TBT | CLS | TTFB | Weight | Requests |\n|---|---|---|---|---|---|---|---|---|---|\n' + rows.join('\n'));
