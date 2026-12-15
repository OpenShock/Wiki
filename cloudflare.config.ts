import { defineConfig } from "cf/config";

/**
 * Cloudflare Workers configuration (Workers Builds).
 *
 * Assets-only Worker: `pnpm run build` statically exports the site to `./out`,
 * then `pnpm run deploy` (or `deploy:preview` on non-production branches)
 * uploads it. `_redirects` (from `public/`) is honored by Workers static assets.
 *
 * https://developers.cloudflare.com/cf/projects/cloudflare-config/
 */
export default defineConfig({
  worker: {
    name: "openshock-wiki",
    compatibilityDate: "2026-12-16",
    // Served only on the custom domain attached in the dashboard.
    // Leaving this out can re-enable the *.workers.dev URL on a deploy.
    workersDev: false,
    // Keep preview URLs so non-production branches get a preview link.
    previewUrls: true,
    assets: {
      // Next exports `/foo` as `foo.html` (trailingSlash: false).
      htmlHandling: "drop-trailing-slash",
      notFoundHandling: "404-page",
    },
    observability: {
      enabled: true,
    },
  },
});
