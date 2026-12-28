import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";
import validate from "./vendor-template/validate.cjs";

async function read(path) {
  return readFile(new URL(path, import.meta.url), "utf8");
}

const sample = JSON.parse(await read("vendor-template/catalog.json"));

test("offline examples match the registered local fixtures", async () => {
  const registry = JSON.parse(await read("registry.json"));
  const catalogs = [];
  for (const row of registry.filter((row) => row.file)) {
    const data = validate(JSON.parse(await read(row.file)));
    assert.equal(data.vendor, row.name);
    catalogs.push(data);
  }
  const examples = vm.runInNewContext((await read("examples.js")) + "\nJSON.stringify(examples)");
  assert.deepEqual(JSON.parse(examples), catalogs);
});

test("catalogs can pause sales and have zero stock", () => {
  const data = structuredClone(sample);
  data.paused = true;
  data.products[0].stock = 0;
  assert.doesNotThrow(() => validate(data));
});

test("reject invalid inventory, duplicate IDs and non-HTTPS links", () => {
  for (const patch of [{ stock: -1 }, { stock: 1.5 }, { price: -1 }, { url: "file:///private" }]) {
    const data = structuredClone(sample);
    Object.assign(data.products[0], patch);
    assert.throws(() => validate(data));
  }
  assert.throws(() => validate({ ...sample, products: [...sample.products, sample.products[0]] }));
});
