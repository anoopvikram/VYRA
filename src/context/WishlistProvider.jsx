import { useEffect, useState } from "react";
import { WishlistContext } from "./wishlistContext";

const STORAGE_KEY = "vyra:wishlist:v1";

export function WishlistProvider({ children }) {
  const [likedIds, setLikedIds] = useState(() => {
    try {
      const ids = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      return new Set(Array.isArray(ids) ? ids.map(String) : []);
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...likedIds])); } catch { /* storage unavailable */ }
  }, [likedIds]);

  const toggleLike = (id) => setLikedIds((previous) => {
    const next = new Set(previous);
    const key = String(id);
    next.has(key) ? next.delete(key) : next.add(key);
    return next;
  });

  return <WishlistContext.Provider value={{ isLiked: (id) => likedIds.has(String(id)), toggleLike }}>{children}</WishlistContext.Provider>;
}
