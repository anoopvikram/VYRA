import { useEffect, useState } from "react";
import { CatalogContext } from "./catalogContext";
import { fetchCatalog, readCatalogCache, writeCatalogCache } from "../data/catalog";

export function CatalogProvider({ children }) {
  const [products, setProducts] = useState(readCatalogCache);
  const [status, setStatus] = useState("loading");
  const [attempt, setAttempt] = useState(0);

  const refresh = () => {
    setStatus("loading");
    setAttempt((previous) => previous + 1);
  };

  // The all-products endpoint returns complete database records, including the
  // featured, new_arrival and bestseller flags. Every page shares one request.
  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 90_000);

    fetchCatalog(controller.signal)
      .then((freshProducts) => {
        if (!active) return;
        setProducts(freshProducts);
        writeCatalogCache(freshProducts);
        setStatus("ready");
      })
      .catch(() => {
        if (active) setStatus("error");
      })
      .finally(() => clearTimeout(timeout));

    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [attempt]);

  return (
    <CatalogContext.Provider value={{ products, status, refresh }}>
      {children}
    </CatalogContext.Provider>
  );
}
