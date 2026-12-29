import { API_URL } from "../config/api.js";
import snapshot from "./Products.js";

export const CATALOG_CACHE_KEY = "vyra:public-catalog:v1";

// Keep only the fields used by the public storefront, including the database IDs.
export function normalizeCatalog(data) {
  if (!Array.isArray(data)) throw new Error("Invalid product catalog");

  const ids = new Set();
  return data.map((product) => {
    if (!product || !["string", "number"].includes(typeof product.id) ||
        String(product.id).trim() === "" || ids.has(String(product.id)) ||
        typeof product.name !== "string" || typeof product.category !== "string" ||
        typeof product.image_url !== "string" ||
        !["string", "number"].includes(typeof product.price) ||
        String(product.price).trim() === "" ||
        !Number.isFinite(Number(product.price))) {
      throw new Error("Invalid product record");
    }
    ids.add(String(product.id));

    return {
      id: product.id,
      name: product.name,
      description: product.description ?? null,
      price: Number(product.price),
      image_url: product.image_url,
      image: product.image_url,
      category: product.category,
      featured: product.featured === true,
      bestseller: product.bestseller === true,
      new_arrival: product.new_arrival === true,
      stock: product.stock ?? null,
    };
  });
}

export function readCatalogCache() {
  try {
    const raw = globalThis.localStorage.getItem(CATALOG_CACHE_KEY);
    if (raw !== null) return normalizeCatalog(JSON.parse(raw));
  } catch {
    // Storage may be disabled, corrupted, or inaccessible.
  }

  return normalizeCatalog(snapshot);
}

export function writeCatalogCache(products) {
  try {
    globalThis.localStorage.setItem(CATALOG_CACHE_KEY, JSON.stringify(products));
  } catch {
    // A storage failure must not interrupt the display of live products.
  }
}

export async function fetchCatalog(signal) {
  const response = await fetch(`${API_URL}/api/products`, {
    signal,
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Catalog request failed (${response.status})`);
  return normalizeCatalog(await response.json());
}
