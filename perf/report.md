# Performance report

Branch: `perf/optimization`. Test setup: see `perf/baseline.md`. Numbers are lab data (Lighthouse, simulated throttling) from one machine. Mobile run-to-run noise is about ±5 points, so read ranges, not single runs.

## Before / after

**Before**

| Page | Device | Perf | LCP | FCP | TBT | CLS | TTFB | Weight | Requests |
|---|---|---|---|---|---|---|---|---|---|
| home | mobile | 46 | 4.85s | 2.34s | 2287ms | 0.000 | 0.09s | 764 KB | 63 |
| home | desktop | 99 | 0.77s | 0.34s | 44ms | 0.000 | 0.07s | 1001 KB | 126 |
| collection | mobile | 61 | 3.44s | 2.23s | 1463ms | 0.000 | 0.08s | 699 KB | 63 |
| collection | desktop | 92 | 1.53s | 0.32s | 127ms | 0.000 | 0.06s | 986 KB | 134 |
| product | mobile | 83 | 3.60s | 0.93s | 322ms | 0.000 | 0.01s | 457 KB | 41 |
| product | desktop | 96 | 1.28s | 0.28s | 6ms | 0.000 | 0.01s | 627 KB | 100 |

**After**

| Page | Device | Perf | LCP | FCP | TBT | CLS | TTFB | Weight | Requests |
|---|---|---|---|---|---|---|---|---|---|
| home | mobile | 89 | 3.30s | 0.92s | 218ms | 0.000 | 0.02s | 531 KB | 44 |
| home | desktop | 99 | 0.86s | 0.28s | 0ms | 0.000 | 0.01s | 733 KB | 104 |
| collection | mobile | 89 | 3.58s | 0.95s | 145ms | 0.000 | 0.01s | 496 KB | 47 |
| collection | desktop | 97 | 1.18s | 0.26s | 10ms | 0.000 | 0.01s | 957 KB | 135 |
| product | mobile | 81 | 3.44s | 0.96s | 427ms | 0.000 | 0.01s | 407 KB | 38 |
| product | desktop | 97 | 1.28s | 0.29s | 0ms | 0.000 | 0.01s | 627 KB | 101 |

Mobile homepage across 4 independent runs on the final build: **perf 81-89, TBT 218-390 ms** (baseline: 46, 2,287 ms).

| Metric (mobile home) | Before | After |
|---|---|---|
| Performance score | 46 | 81-89 |
| Total Blocking Time | 2,287 ms | 218-390 ms |
| FCP | 2.34 s | 0.9-1.0 s |
| Transfer / requests (Lighthouse window) | 764 KB / 63 | 410-531 KB / 39-44 |
| CLS | 0 | 0 |
| TTFB | 90 ms | 10-20 ms |

### Targets

| Target | Status |
|---|---|
| CLS < 0.1 | **Met** (0.000 on every page) |
| INP < 200 ms | **Not measurable in the lab** (Lighthouse has no INP). TBT is the proxy: desktop 0-10 ms, mobile home/collection 145-390 ms. Needs field data (CrUX or RUM). |
| Mobile perf 90+ | **Not fully met**: home 81-89 (reached 90 in some runs), collection 89, product 81. |
| LCP < 2.5 s | **Not met in the simulated mobile run** (3.1-3.6 s). The *observed* (unthrottled) LCP is about 0.3-0.7 s: the hero downloads in ~20 ms. The gap is Lighthouse's slow-4G / 4x-CPU model dividing bandwidth across ~190 KB of JS and CSS. Desktop LCP is 0.9-1.3 s. Confirming on real devices needs field data. |

## What changed

**Rendering and JavaScript (biggest win)**

1. `ProductCard` is now a **server component**. Only the wishlist and add-to-cart buttons are client islands (`ProductCardActions.tsx`). Islands take just a product id (looked up in the trusted catalogue), so product objects are no longer serialised per button. This cut hydration cost by roughly 75%.
2. The four copy-pasted homepage carousels were replaced by one `ProductCarousel` that receives server-rendered cards as `children`. It uses native CSS scroll-snap (no JS touch handlers). This also **fixed a responsive bug**: the old slide offset was hard-coded to 20% per step at every breakpoint, so mobile and tablet swipes landed misaligned.
3. `content-visibility: auto` on the ten below-the-fold homepage sections.
4. The hover image swap is CSS-only, skipped on the homepage carousels, and hidden (so never fetched) on touch devices elsewhere.

**Images**

5. The hero now goes through the optimiser with proper art direction (`getImageProps` + `<picture>`), plus a **media-gated `<link rel=preload>`** per breakpoint with `fetchpriority=high`. Before, it was a raw `<img>` with no preload.
6. Removed `priority` from the below-the-fold "Shop by category" images (they were preloaded at page load) and from both header logos. React auto-preloads non-lazy images, so `loading="eager"` was no fix; the default lazy loading means the hidden breakpoint's logo is never fetched.
7. Logo: new 69 KB `bachapointe-logo-400.png` (the original is 1.9 MB and is shown at 46-84 px). Originals untouched.
8. Added `sizes` to every `fill` image that lacked it (cart drawer, checkout, search thumbnails). Without it the browser assumed 100vw.
9. The first row of collection pages loads eagerly (their LCP image was lazy-loaded, a 413 ms load delay).
10. Trimmed `images.deviceSizes` / `imageSizes` (fewer `srcset` entries, smaller HTML).

**Network, caching and build**

11. The 53 product pages and 10 curated collections are statically generated (`generateStaticParams`), with no per-request render. Product pages no longer ship the whole catalogue to the browser just to show 4 related items.
12. Removed `prefetch={true}` from 7 links (every card was force-prefetching two routes). Next's default viewport prefetch stays.
13. `/assets/*` is now `Cache-Control: public, max-age=2592000, stale-while-revalidate=86400` (Next defaulted to `max-age=0`).

**Responsiveness bugs found and fixed along the way**

- "Add to cart" and "Buy Now" on product pages rendered **25-28 px tall** on phones (`flex-1` inside a `flex-col` overrides `h-[52px]`). The same bug hit the footer newsletter input (22 px) and the track-order buttons. All are now 44-52 px.
- Cart-drawer quantity, remove and close targets enlarged to 36-44 px with accessible labels. The announcement bar no longer clips text on phones. Footer brand block alignment fixed.
- Audit: no horizontal overflow on any of 16 routes at 320 / 375 / 768 / 1024 / 1440 px.

## Tried and reverted

- `experimental.inlineCss`: gzipped HTML grew from 38 KB to 71 KB (the CSS is embedded twice) and FCP got slower (0.92 s to 1.1-1.4 s). Reverted.

## Verified (Playwright, production build)

Add to cart from a homepage card (drawer opens, cart persists to localStorage); wishlist toggle (`aria-pressed`); carousel arrows (5 cards visible at 1280px) and native touch scroll; product page, then Buy Now, then `/checkout` loads; collection-page add-to-cart; zero JS errors.

**Not tested:** placing a real order (needs the order webhook configured) or any payment flow. The repo has no automated test suite.

## Remaining issues

- **Product page on mobile (81, TBT ~430 ms):** `ProductDetailClient` is one large client component (gallery, tabs, gift widget, related cards, header). Splitting it so only the interactive parts hydrate is the next best win.
- **Simulated mobile LCP 3.1-3.6 s:** driven by ~190 KB of early JS (React and the Next runtime, mostly unavoidable) plus CSS. Lowering it further means less framework JS, not more image work.
- **Source images:** `public/assets` is 29 MB. The optimiser resizes on demand (cold hit 60-500 ms, then cached), but the originals are oversized: several product PNGs are 0.9-1.4 MB, about 12 category PNGs are ~0.5 MB each, and `categories/3d/*` duplicates `categories/shop-by-category/*`. Re-exporting them as ~1000 px WebP would shrink cold-start time and the repo. I did not overwrite your originals (no backup existed before this session).
- **Desktop weight and request counts vary** with how many lazy images fall inside Lighthouse's load window. Do not read the desktop weight deltas as precise.

## Manual actions (need access I don't have)

1. **CDN, Brotli and HTTP/2/3.** `next start` only gzips. Put a CDN or reverse proxy in front (Cloudflare, Vercel, nginx) with Brotli on. Tell me which you use and I can tune headers for it.
2. **HTML cache headers on self-hosted deploys.** Next marks static pages `s-maxage=31536000`. A CDN will serve stale HTML after a deploy unless you purge on release (Vercel does this automatically).
3. **Decision: `browserslist`.** Lighthouse flags ~12 KB of legacy polyfills (`Array.at`, `flat`). Targeting Chrome 92+ removes them but drops very old Android browsers. I left it alone because that is a business call for your audience.
4. **Field data.** Enable Web Vitals reporting (Vercel Analytics or CrUX) to see real INP and LCP.
5. Optionally re-export the oversized source images (see above).
