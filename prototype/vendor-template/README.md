# OpenShock sample vendor repository

1. Create a public GitHub repository with a main branch. Put the contents of this folder at its root, including the hidden .github folder for optional validation.
2. Replace the sample data in catalog.json. Use the visual editor or GitHub's pencil icon. Never include secrets, customer information or private contact details.
3. Commit your changes. Check the Actions tab for the validation result if enabled. To validate locally with Node, run `node validate.cjs` in this folder.
4. Share your seller name and GitHub owner/repository with the operator once. The name must match the registry. The catalog is read from https://raw.githubusercontent.com/OWNER/REPOSITORY/main/catalog.json.

## Updating stock

Set stock to 0 to disable orders for a counted product. Counts of 1 through 3 show low stock. Set paused to true to pause every product. Publish updates by committing the file. The reader checks every five minutes, and GitHub may cache files.

## Version 1 fields

Use two-letter uppercase country codes. Each product has a unique lowercase id, a product name, contents, a category (kit, hub, device or extra), and an HTTPS url for a public listing or contact page. Only list assembled bundles in kit.

Use availability "stock" for counted items, "preorder" or "custom" for orders without a fixed quantity, or "unknown" to disable checkout. Keep stock as a nonnegative integer even where ignored.

Use method Shopify, Stripe, Etsy, Store or Inquiry. Prices are EUR numbers except for Inquiry, where price is null. The prototype simulates handoffs and never executes payments. No images, credentials or hosting service beyond GitHub are needed.
