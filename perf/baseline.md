# Performance baseline

**Captured:** 2026-11-15. Lighthouse (performance category), production build (`next build && next start`) served locally on :3002, headless Chrome, Lighthouse default simulated throttling (mobile = Slow 4G + 4x CPU; desktop preset).
**Stack:** Next.js 15.5 (App Router), React 19, Tailwind 4, npm. No third-party scripts (CSP is `'self'` only). No backend or database (static catalogue in `src/data`).

> **Caveat:** this baseline was taken *after* an earlier round of fixes in the same session, because the Lighthouse brief arrived mid-work. Those fixes were already in: art-directed optimised hero, shared scroll-snap carousel, 400px logo, removal of forced `prefetch`, static generation of product and collection pages, and 30-day cache headers on `/assets`. The real pre-session state was therefore slower than this table. Treat the improvement as a lower bound. See the snapshot commit in `git log`.

| Page | Device | Perf | LCP | FCP | TBT | CLS | TTFB | Weight | Requests |
|---|---|---|---|---|---|---|---|---|---|
| home | mobile | 46 | 4.85s | 2.34s | 2287ms | 0.000 | 0.09s | 764 KB | 63 |
| home | desktop | 99 | 0.77s | 0.34s | 44ms | 0.000 | 0.07s | 1001 KB | 126 |
| collection | mobile | 61 | 3.44s | 2.23s | 1463ms | 0.000 | 0.08s | 699 KB | 63 |
| collection | desktop | 92 | 1.53s | 0.32s | 127ms | 0.000 | 0.06s | 986 KB | 134 |
| product | mobile | 83 | 3.60s | 0.93s | 322ms | 0.000 | 0.01s | 457 KB | 41 |
| product | desktop | 96 | 1.28s | 0.28s | 6ms | 0.000 | 0.01s | 627 KB | 100 |

Raw JSON is in `perf/lh-raw/baseline-*.json`. Re-run with `perf/run-lh.sh <label>` then `node perf/summarize.js <label>`.

## Diagnosis from the baseline (mobile home, perf 46)

- TBT 2,287 ms. Almost all of it was React hydration (`chunk 255`, ~1.8 s of scripting) of ~53 context-consuming product cards, plus a 528 KB HTML document with 131 `<img>` tags.
- The LCP image (hero) was already preloaded, high priority and only 30 KB, so the problem was main-thread work, not image delivery.
