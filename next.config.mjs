import createMDX from "@next/mdx";
import withLinaria from "next-with-linaria";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isDev = process.env.NODE_ENV !== "production";

/*
  Enforced: only directives that can't break a third-party integration. A full script/style
  policy can't be enforced on a statically generated Next.js site without 'unsafe-inline' —
  nonces need per-request rendering, and the inline RSC payload changes every build so it
  can't be hashed — which would leave it weak enough not to be worth the breakage risk.
*/
const ENFORCED_CSP = [
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "object-src 'none'"
].join("; ");

/*
  Report-only until it has run in production without violations: reCAPTCHA and the Sandpack
  bundler iframes each pull from hosts that change over time, and an enforced miss would
  silently break the contact form or every sandbox.
*/
const REPORT_ONLY_CSP = [
  "default-src 'self'",
  // Cloudflare injects its Web Analytics beacon into every page at the edge, so its host has to be allowed here.
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.google.com/recaptcha/ https://www.gstatic.com/recaptcha/ https://static.cloudflareinsights.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.google.com",
  "font-src 'self' data:",
  // The injected beacon reports to cloudflareinsights.com rather than to this origin.
  `connect-src 'self'${isDev ? " ws:" : ""} https://www.google.com/recaptcha/ https://cloudflareinsights.com`,
  "frame-src https://*.codesandbox.io https://*.csb.app https://www.google.com/recaptcha/ https://recaptcha.google.com/recaptcha/",
  // data: for Mixpanel's replay compressor, which falls back to a data: worker where a blob: one is refused.
  "worker-src 'self' blob: data:",
  "media-src 'self'",
  "manifest-src 'self'",
  // Sandpack's "Open in CodeSandbox" posts a form to codesandbox.io.
  "form-action 'self' https://codesandbox.io",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "object-src 'none'"
].join("; ");

const SECURITY_HEADERS = [
  // No includeSubDomains/preload: they'd force every harshal-ladhe.in subdomain onto HTTPS for two years, and preload is near-impossible to undo.
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Still sends the origin cross-site, so referral analytics and the page-view referrer keep working.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Clipboard and fullscreen stay allowed: copy buttons and Sandpack previews use them.
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
  // Legacy twin of frame-ancestors for browsers that predate CSP level 2.
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: ENFORCED_CSP },
  { key: "Content-Security-Policy-Report-Only", value: REPORT_ONLY_CSP }
];

/*
  public/ files aren't fingerprinted, so they get a day of freshness plus a week of background
  revalidation rather than immutable caching; Next already sets immutable on /_next/static.
*/
const PUBLIC_ASSET_CACHE = "public, max-age=86400, stale-while-revalidate=604800";

// Feeds and the search index change only on deploy, so an hour keeps readers and crawlers close to current.
const GENERATED_FILE_CACHE = "public, max-age=3600, stale-while-revalidate=86400";

/*
  Old URLs Google still shows in search; redirecting passes their ranking on instead of losing it
  to a 404. Listed one by one rather than /snippet/* → /tutorial/*, since some snippets never moved.
*/
const MOVED_PAGES = {
  "/post/css-transitions-guide": "/post/animations/css-transitions-guide",
  "/post/mastering-css-grid": "/post/css/mastering-css-grid",
  "/post/getting-started-with-css-grid": "/post/css/getting-started-with-css-grid",
  "/post/responsive-css-grid-layouts": "/post/css/responsive-css-grid-layouts",
  "/post/git-basics-for-beginners": "/post/git/git-basics-for-beginners",
  "/post/advanced-git-techniques-and-workflows": "/post/git/advanced-git-techniques-and-workflows",
  "/snippet/dynamic-viewport-width-units": "/tutorial/dynamic-viewport-width-units",
  "/snippet/dynamic-viewport-height-units": "/tutorial/dynamic-viewport-height-units",
  "/snippet/dynamic-viewport-inline-block-units": "/tutorial/dynamic-viewport-inline-block-units",
  "/snippet/exponential-backoff-with-jitter": "/tutorial/exponential-backoff-with-jitter",
  "/snippet/async-retry-exponential-backoff": "/tutorial/async-retry-exponential-backoff",
  "/snippet/holy-grail-layout": "/tutorial/holy-grail-layout",
  "/snippet/env-safe-area-insets": "/tutorial/env-safe-area-insets",
  "/snippet/light-dark-color-scheme": "/tutorial/light-dark-color-scheme",
  "/snippet/min-max-clamp-functions": "/tutorial/min-max-clamp-functions",
  "/snippet/will-change-property": "/tutorial/will-change-property",
  "/snippet/fluid-typography-and-spacing": "/tutorial/fluid-typography-and-spacing"
};

// Google still ranks many pages under the former address, and only a permanent redirect passes that on to the new one.
const FORMER_HOST = "harshal-ladhe.vercel.app";

/** @type {import("next").NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  // Runs every <Link>/router navigation through the View Transitions API so <ViewTransition> boundaries can animate page swaps.
  // experimental: {
  //   viewTransition: true,
  // },
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  /*
    Off because the optimiser can't resize on Cloudflare Workers: /_next/image returned the original
    bytes at every width, as a download (Content-Disposition: attachment). Search engines then saw a
    different, downloadable URL in <img> than the one in the image sitemap, og:image and JSON-LD,
    which kept images out of Google Images and Bing Images. The files are already WebP.
  */
  images: {
    unoptimized: true,
  },
  // fastCheck's heuristic skip was dropping Linaria styles on some routes
  // (error/not-found pages rendered unstyled) — disable it for correctness.
  linaria: {
    fastCheck: false,
  },
  sassOptions: {
    // Lets SCSS files import shared partials by bare name instead of fragile relative paths.
    includePaths: [path.join(__dirname, "src/styles")],
  },
  webpack: (config) => {
    config.cache = { type: "filesystem" };
    return config;
  },
  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      { source: "/assets/:path*", headers: [{ key: "Cache-Control", value: PUBLIC_ASSET_CACHE }] },
      { source: "/sounds/:path*", headers: [{ key: "Cache-Control", value: PUBLIC_ASSET_CACHE }] },
      ...["/atom.xml", "/sitemap.xml", "/robots.txt", "/search-index.json", "/manifest.webmanifest"].map((source) => ({
        source,
        headers: [{ key: "Cache-Control", value: GENERATED_FILE_CACHE }]
      }))
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: FORMER_HOST }],
        destination: "https://harshal-ladhe.in/:path*",
        permanent: true
      },
      ...Object.entries(MOVED_PAGES).map(([source, destination]) => ({ source, destination, permanent: true }))
    ];
  }
};

// Pass plugins as absolute path strings — Turbopack requires serialisable (non-function) loader
// options, and mdx-js-loader resolves string entries via require.resolve at compile time.
const withMDX = createMDX({
  options: {
    remarkPlugins: [
      path.join(__dirname, "src/lib/remark-git-dates.mjs"),
      // Build-time injection keeps snippet/tutorial meta in step with git history, no hand-kept frontmatter.
      path.join(__dirname, "src/lib/remark-content-metadata.mjs"),
      // Same for posts — dates and read time come from git and the text, never from frontmatter.
      path.join(__dirname, "src/lib/remark-post-meta.mjs"),
      // Plain MDX is CommonMark only — without GFM, pipe tables render as literal text.
      "remark-gfm",
    ],
    // Highlighting at build time with CSS-variable token colours lets theming work without client JS.
    rehypePlugins: [path.join(__dirname, "src/lib/shiki/rehype-shiki.mjs")],
  },
});
export default withLinaria(withMDX(nextConfig));
