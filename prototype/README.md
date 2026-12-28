# OpenShock hardware finder prototype

Open index.html directly for the offline demo. Keep the files together. Offline examples.js is a fixed snapshot. From the footer use Seller tools to edit a catalog, download catalog.json, then use Preview catalog file to view just that file locally. Refresh or exit preview to return. Nothing is uploaded.

## Run with independent vendor feeds

Use Node 24+ and run `node server.mjs` from this directory. Open http://127.0.0.1:4173/ in a browser. No package installation or account is needed to browse. The local server reads registry.json at startup. Replace a sample row or add a registered vendor and restart the reader once:

```json
{"name":"Seller name","repo":"github-owner/openshock-store"}
```

Give vendors the vendor-template folder. They can maintain their own public main/catalog.json without changing this project. A file entry instead of repo means a local fixture relative to this folder. To try it locally, replace vendor-template/catalog.json with an edited download keeping the registered name Fjord Labs. Only the server mode reads these files automatically.

The reader checks each catalog every five minutes. Browsers read the combined cache every 30 seconds. Invalid updates, unavailable feeds or seller-name mismatches keep the last good snapshot in memory. After 30 minutes of failed refreshes, stock is marked unconfirmed and ordering is disabled. At 24 hours the listing drops from available-only results. A successful refresh restores it. Restarting clears the cache. Freshness refers to retrieval time, not the last stock count.

This is a local demonstration, with no login, public deployment, live Shopify integration, real order links or payment processing. The optional Actions workflow runs validation after a push. The reader also validates independently. A production service would need durable caching and review of vendor identities and destination domains before enabling real links.

## Build the standalone editor

Run `node prototype/build-editor.mjs` from the repository root with Node 24+. The generated `prototype/pages/` directory contains only the editor and its static dependencies. Serve this directory at any path, including a GitHub Pages project subpath. No deployment is configured. Keep the storefront and catalog reader separate.

The optional Load from public GitHub action reads a public repository directly in the editor browser only after the user clicks Load. Enter owner/repository. The editor does not use GitHub credentials or commit changes.
