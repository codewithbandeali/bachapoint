import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === 'development';

/**
 * Content-Security-Policy (production only; the dev server needs eval + websockets).
 *
 * - No 'unsafe-eval'. 'unsafe-inline' for scripts is required by Next's inline
 *   bootstrap/hydration data unless per-request nonces are used (which would make
 *   every page dynamic). Everything else is locked to this origin.
 * - Fonts are self-hosted by next/font, so no third-party font origins are needed.
 * - Images only from this origin (next/image proxies local files).
 */
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "manifest-src 'self'",
  "upgrade-insecure-requests",
].join('; ');

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  // Legacy XSS auditors introduce their own vulnerabilities; the modern guidance is to disable them.
  { key: 'X-XSS-Protection', value: '0' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
  { key: 'X-Permitted-Cross-Domain-Policies', value: 'none' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()',
  },
];

if (!isDev) {
  securityHeaders.push(
    { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
    { key: 'Content-Security-Policy', value: csp },
  );
}

const nextConfig: NextConfig = {
  // Allows a second build/dev instance without clobbering the primary .next directory.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  // Do not advertise the framework.
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    // A shorter width ladder than the default (8 device sizes up to 3840px): fewer srcset
    // entries per <img> keeps the HTML small, and larger candidates are never useful here.
    deviceSizes: [360, 640, 828, 1080, 1440, 1920],
    imageSizes: [64, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
    // SVG optimisation has been a source of Next.js image-API vulnerabilities; keep it off.
    dangerouslyAllowSVG: false,
  },
  compress: true,
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/pages/wishlist',
        destination: '/wishlist',
        permanent: true,
      },
      // Common URL variants so footer wording / old links never land on a 404.
      { source: '/my-account', destination: '/account', permanent: false },
      { source: '/about-us', destination: '/about', permanent: true },
      { source: '/contact-us', destination: '/contact', permanent: true },
      { source: '/faqs', destination: '/faq', permanent: true },
      { source: '/returns', destination: '/shipping-returns', permanent: true },
      { source: '/return-policy', destination: '/shipping-returns', permanent: true },
      { source: '/shipping-policy', destination: '/shipping-returns', permanent: true },
      { source: '/privacy', destination: '/privacy-policy', permanent: true },
      { source: '/terms-and-conditions', destination: '/terms', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
      {
        // Files in /public default to max-age=0 (revalidate on every visit). These are
        // images/fonts that rarely change, so let browsers and CDNs keep them for 30 days.
        source: '/assets/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' }],
      },
      {
        // Never let a CDN or browser cache order responses.
        source: '/api/:path*',
        headers: [{ key: 'Cache-Control', value: 'no-store' }],
      },
    ];
  },
};

export default nextConfig;
