import test from "node:test";
import assert from "node:assert/strict";
import snapshot from "../src/data/Products.js";
import {
  CATALOG_CACHE_KEY,
  normalizeCatalog,
  readCatalogCache,
  writeCatalogCache,
  fetchCatalog,
} from "../src/data/catalog.js";

function installStorage(t) {
  const contents = new Map();
  const previous = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: (key) => contents.get(key) ?? null,
      setItem: (key, value) => contents.set(key, value),
    },
  });
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, "localStorage", previous);
    else delete globalThis.localStorage;
  });
  return contents;
}

test("first visit uses the database snapshot, including selection flags and price", (t) => {
  installStorage(t);
  const products = readCatalogCache();
  assert.deepEqual(products, normalizeCatalog(snapshot));
  assert.equal(products.length, 5);
  assert.equal(products.find((p) => p.id === 1).price, 999);
  assert.equal(products.filter((p) => p.featured).length, 3);
  assert.equal(products.filter((p) => p.new_arrival).length, 4);
  assert.equal(products.filter((p) => p.bestseller).length, 3);
});

test("successful live results replace the snapshot for later visits", (t) => {
  installStorage(t);
  const fresh = normalizeCatalog([{ ...snapshot[0], price: "1234.00" }]);
  writeCatalogCache(fresh);
  assert.deepEqual(readCatalogCache(), fresh);
  assert.equal(readCatalogCache()[0].price, 1234);
});

test("an empty live catalog remains empty; corrupt storage falls back to snapshot", (t) => {
  const storage = installStorage(t);
  writeCatalogCache([]);
  assert.deepEqual(readCatalogCache(), []);
  storage.set(CATALOG_CACHE_KEY, "not JSON");
  assert.deepEqual(readCatalogCache(), normalizeCatalog(snapshot));
  storage.set(CATALOG_CACHE_KEY, JSON.stringify({ message: "server error" }));
  assert.deepEqual(readCatalogCache(), normalizeCatalog(snapshot));
});

test("fetches the public catalog and validates responses before caching", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.match(url, /\/api\/products$/);
    assert.equal(options.cache, "no-store");
    return { ok: true, json: async () => snapshot };
  });
  assert.deepEqual(await fetchCatalog(), normalizeCatalog(snapshot));
  fetch.mock.mockImplementation(async () => ({ ok: false, status: 500 }));
  await assert.rejects(fetchCatalog(), /500/);
  fetch.mock.mockImplementation(async () => ({ ok: true, json: async () => ({ message: "bad payload" }) }));
  await assert.rejects(fetchCatalog(), /Invalid product catalog/);
  assert.throws(() => normalizeCatalog([...snapshot, snapshot[0]]), /Invalid product record/);
});
