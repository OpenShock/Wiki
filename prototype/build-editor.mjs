import { mkdir, readFile, writeFile } from "node:fs/promises";
import validate from "./vendor-template/validate.cjs";
const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const output = new URL("./pages/", import.meta.url);
const example = validate(JSON.parse(await read("vendor-template/catalog.json")));
const editor = (await read("editor.html"))
  .replace(/<a href="index.html">[^<]*<\/a>/, "<b>OpenShock</b>")
  .replace(/<p>\s*Try your download locally[^<]*<\/p>/, "")
  .replace("vendor-template/validate.cjs", "validate.js");
await mkdir(output, { recursive: true });
for (const [path, content] of Object.entries({
  "index.html": editor,
  "style.css": await read("style.css"),
  "validate.js": await read("vendor-template/validate.cjs"),
  "examples.js": "const examples = " + JSON.stringify([example]),
}))
  await writeFile(new URL(path, output), content);
