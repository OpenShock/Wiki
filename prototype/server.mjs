// Local prototype only. Public GitHub repositories need no credentials.
import http from "node:http";
import { readFile } from "node:fs/promises";
import validate from "./vendor-template/validate.cjs";
const read = (path) => readFile(new URL(path, import.meta.url));
const registry = JSON.parse(await read("registry.json"));
const cache = new Map();
const interval = 300000;
async function update(row) {
  const previous = cache.get(row.name);
  try {
    let raw;
    if (row.repo) {
      if (!/^[\w-]+\/[\w.-]+$/.test(row.repo) || row.repo.endsWith("/.."))
        throw Error("Invalid repository");
      const url = "https://raw.githubusercontent.com/" + row.repo + "/main/catalog.json";
      const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(8000) });
      if (!response.ok) throw Error("GitHub HTTP " + response.status);
      raw = "";
      for await (const chunk of response.body.pipeThrough(new TextDecoderStream())) {
        raw += chunk;
        if (raw.length > 128000) throw Error("Catalog too large");
      }
    } else raw = await read(row.file);
    const data = validate(JSON.parse(raw));
    if (data.vendor !== row.name) throw Error("Seller name differs from registry");
    cache.set(row.name, { data, good: Date.now(), failed: false });
  } catch (error) {
    console.warn(row.name, error.message);
    cache.set(row.name, { ...previous, failed: true });
  }
}
async function sync() {
  await Promise.all(registry.map(update));
}
await sync();
setInterval(sync, interval);
const routes = new Set([
  "hub.webp",
  "logo.png",
  "index.html",
  "editor.html",
  "vendor-template/validate.cjs",
  "vendor-template/catalog.json",
  "examples.js",
  "style.css",
]);
http
  .createServer(async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    const path = req.url.split("?")[0].slice(1) || "index.html";
    if (path === "catalog") {
      res.setHeader("Content-Type", "application/json");
      return res.end(JSON.stringify([...cache.values()]));
    }
    if (routes.has(path)) {
      try {
        const bytes = await read(path);
        res.setHeader(
          "Content-Type",
          {
            png: "image/png",
            webp: "image/webp",
            cjs: "text/javascript",
            js: "text/javascript",
            html: "text/html",
            css: "text/css",
            json: "application/json",
          }[path.split(".").pop()] + "; charset=utf-8",
        );
        return res.end(bytes);
      } catch {}
    }
    res.writeHead(404).end();
  })
  .listen(Number(process.env.PORT || 4173), "127.0.0.1", function () {
    console.log("Hardware finder at http://127.0.0.1:" + this.address().port);
  });
