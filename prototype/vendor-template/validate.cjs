// Shared by the offline editor, storefront, catalog reader and GitHub Actions.
function validateCatalog(c) {
  const fail = (message) => {
    throw new Error(message);
  };
  const text = (s) => typeof s === "string" && s.trim() && s.length <= 120;
  const country = (code) => typeof code === "string" && /^[A-Z]{2}$/.test(code);
  if (c?.version !== 1 || !text(c.vendor) || typeof c.paused !== "boolean")
    fail("Expected version 1, a seller name and a true/false paused flag.");
  if (
    !country(c.country) ||
    !Array.isArray(c.shipsTo) ||
    !c.shipsTo.length ||
    c.shipsTo.length > 250 ||
    !c.shipsTo.every(country)
  )
    fail("Use two-letter uppercase country codes for origin and destinations.");
  if (!Array.isArray(c.products) || c.products.length > 50) fail("Expected up to 50 products.");
  const ids = new Set();
  c.products.forEach((p, i) => {
    const check = (ok, msg) => {
      if (!ok) fail("Product " + (i + 1) + " — " + msg);
    };
    check(
      p && text(p.id) && /^[a-z0-9-]+$/.test(p.id) && !ids.has(p.id),
      "use a unique lowercase ID with letters, digits or hyphens.",
    );
    ids.add(p.id);
    check(
      text(p.product) && text(p.contents),
      "enter a name and contents, each up to 120 characters.",
    );
    check(["kit", "hub", "device", "extra"].includes(p.category), "invalid category.");
    check(
      ["Shopify", "Stripe", "Etsy", "Store", "Inquiry"].includes(p.method),
      "invalid order method.",
    );
    check(
      ["stock", "custom", "preorder", "unknown"].includes(p.availability),
      "invalid availability.",
    );
    check(
      Number.isInteger(p.stock) && p.stock >= 0 && p.stock <= 99999,
      "use a whole stock count from 0 to 99999.",
    );
    check(
      p.method === "Inquiry"
        ? p.price === null
        : Number.isFinite(p.price) &&
            p.price > 0 &&
            p.price < 100000 &&
            Number(p.price.toFixed(2)) === p.price,
      "use a positive EUR price with up to two decimals, or null for inquiries.",
    );
    let link;
    try {
      link = new URL(p.url);
    } catch {}
    check(
      typeof p.url === "string" &&
        p.url.length <= 1024 &&
        link?.protocol === "https:" &&
        !link.username &&
        !link.password,
      "use a public HTTPS store or contact URL.",
    );
  });
  return c;
}
if (typeof module !== "undefined") {
  module.exports = validateCatalog;
  if (require.main === module) {
    const fs = require("node:fs");
    validateCatalog(JSON.parse(fs.readFileSync("catalog.json", "utf8")));
    console.log("Catalog valid");
  }
}
