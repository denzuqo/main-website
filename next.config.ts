import type { NextConfig } from "next";

/**
 * Content-Security-Policy, set statically (not per-request via middleware).
 *
 * This page is fully static — every route is prerendered once at build
 * time (see the `bun run build` output: "○ Static"). A nonce generated
 * per-request in middleware can never be embedded into HTML that was
 * already rendered at build time, so the textbook nonce + 'strict-dynamic'
 * pattern (which assumes dynamic/SSR rendering) doesn't apply here —
 * trying to force this content-only, zero-user-input page into dynamic
 * rendering just to satisfy that pattern would trade away the static
 * caching this page should have, for no real security benefit.
 *
 * Next.js's own App Router runtime injects small inline `<script>` tags
 * into every page (to stream the RSC payload for hydration), so
 * `script-src` needs `'unsafe-inline'` on a static site like this one.
 * `'unsafe-eval'` is added only in development, where Next's Fast Refresh
 * client requires it — the production bundle does not use `eval`.
 */
const isDev = process.env.NODE_ENV === "development";

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "X-Frame-Options", value: "DENY" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
