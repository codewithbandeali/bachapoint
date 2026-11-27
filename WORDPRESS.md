# WordPress / WooCommerce integration

The website (Next.js) is the storefront. **WordPress + WooCommerce at https://bachapointe.com is the backend** for prices, stock and orders.

## How it works

| What | Direction | How |
|---|---|---|
| Price, sale price, stock | WordPress → site | Read from the public WooCommerce **Store API** (no credentials). Matched to the site's products by **SKU**. Pages refresh from WordPress every 5 minutes. |
| Orders | site → WordPress | `POST /api/orders` validates the order, **re-prices it from WooCommerce**, then creates it with the WooCommerce REST API (`/wc/v3/orders`). It appears in WordPress admin under WooCommerce > Orders. |
| Fallback | | If WordPress is slow or down, pages use the built-in product data and the site keeps working. If an order cannot be stored, the customer is told ordering is unavailable. A false "order placed" is never shown. |

Code: [src/lib/woocommerce.ts](src/lib/woocommerce.ts) (all WordPress calls), [src/lib/live.ts](src/lib/live.ts) (how live data is layered on a product), [src/context/LiveCatalogContext.tsx](src/context/LiveCatalogContext.tsx) (gives the browser's cart/wishlist/search the same live prices), [src/app/api/orders/route.ts](src/app/api/orders/route.ts).

## Newsletter

Footer signups are saved in WordPress: **Tools > Newsletter subscribers** (with a CSV download). The storefront's server sends them to `POST /wp-json/bachapointe/v1/newsletter` using the same WordPress application password as orders, so the endpoint is not public. The endpoint comes from the must-use plugin in [wordpress/mu-plugins/bachapointe-storefront.php](wordpress/mu-plugins/bachapointe-storefront.php), installed at `wp-content/mu-plugins/` on the server. If you change it, copy the new version there.

## Hosting

The storefront runs as a Hostinger **Web App** at https://shop.bachapointe.com and redeploys automatically on every push to `main` of the GitHub repo. Its environment variables are set in hPanel (Websites > shop.bachapointe.com > Environment variables); changing a `NEXT_PUBLIC_*` value needs "Apply changes" (a redeploy).

## Configuration (server only)

Put these in `.env.local` (git-ignored; never prefix with `NEXT_PUBLIC_`). See `.env.example`.

```
WC_STORE_URL=https://bachapointe.com
WC_API_USER=<wordpress username>
WC_API_PASSWORD=<application password>
```

Without `WC_API_USER` / `WC_API_PASSWORD`, orders fall back to `ORDER_WEBHOOK_URL` (the previous behaviour).

**Security note:** the current credential is a WordPress *administrator* application password. If it leaks, the whole WordPress site is exposed. Replace it with a dedicated WooCommerce REST key or a restricted user when convenient, then update `.env.local`. No code change is needed.

## What was set up in WordPress

- 53 products created and published, with prices, sale prices, stock status, slugs, SKUs and images (43 uploaded). Each carries the meta `_nextjs_sync_source = bachapointe-frontend`.
- Store currency set to **PKR** (0 decimals). **Cash on Delivery** and **Bank Deposit** payment methods enabled.
- Orders arrive as: Cash on Delivery = *Processing*; Bank Deposit = *On hold* (until you confirm payment). Shipping, gift wrap, gift card and the 5% bank discount are recorded as order lines/fees.

## Known limits

- **Products added only in WordPress do not appear on the site yet.** The site's pages and curated lists come from `src/data/products.ts`; WordPress supplies live price/stock/ids for the 53 existing SKUs. To show new products, add them to the data file with the same SKU as in WordPress.
- 26 products have no photo (they use a placeholder in both places). Upload photos in WordPress and add the same images to the site.
- Product descriptions, categories and ratings are not in WordPress yet.
- Order creation can take 3-18 seconds because WordPress sends its emails synchronously. Consider an SMTP/email-queue plugin.
- Changes in WordPress show on the site within 5 minutes (not instantly).
