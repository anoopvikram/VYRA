import { useCatalog } from "../context/catalogContext";
import CatalogStatus from "../components/CatalogStatus";
import { useMemo, useState } from "react";
import { useWishlist } from "../context/wishlistContext";
import ProductCard from "../components/ProductCard";
import { MdKeyboardArrowDown } from "react-icons/md";

export default function Collections() {
  const { isLiked, toggleLike } = useWishlist();
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState("default");
  const { products, status } = useCatalog();

  const categories = ["all", ...new Set([...["men", "women", "kids"], ...products.map((product) => product.category)])];
  const filteredProducts = useMemo(() => {
    const list = activeCategory === "all" ? [...products] : products.filter((p) => p.category === activeCategory);
    if (sortOrder === "low-high") list.sort((a, b) => a.price - b.price);
    if (sortOrder === "high-low") list.sort((a, b) => b.price - a.price);
    return list;
  }, [products, activeCategory, sortOrder]);

  return (
    <main className="page-shell">
      <div className="mx-auto max-w-6xl">
        <header>
          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
            <h1 className="text-2xl font-extrabold sm:text-3xl">All Collections</h1>
            <span aria-live="polite" className="shrink-0 rounded-full bg-black/30 px-3 py-1 text-sm">{filteredProducts.length} items</span>
          </div>
          <p className="mt-1 text-sm text-white/70">Explore styles for everyone.</p>
          <CatalogStatus />

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div role="group" aria-label="Filter by category" className="flex min-w-0 flex-wrap gap-2">
              {categories.map((cat) => (
                <button type="button" key={cat} aria-pressed={activeCategory === cat} onClick={() => setActiveCategory(cat)}
                  className={`min-h-11 rounded-full border px-3.5 text-sm capitalize transition sm:px-4 ${activeCategory === cat ? "border-white bg-white text-black" : "border-white/20 bg-white/10 hover:bg-white/20"}`}
                >{cat}</button>
              ))}
            </div>

            <div className="relative shrink-0 self-start sm:self-auto">
              <select aria-label="Sort products by price" value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}
                className="min-h-11 appearance-none rounded-full border border-white/20 bg-gray-900 py-2 pl-4 pr-10 text-sm text-white">
                <option value="default">Sort by price</option>
                <option value="low-high">Price: Low to high</option>
                <option value="high-low">Price: High to low</option>
              </select>
              <MdKeyboardArrowDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2" />
            </div>
          </div>
        </header>

        <section className="catalog-grid mt-6 sm:mt-8" aria-label="Products">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} liked={isLiked(product.id)} onToggleLike={toggleLike} catalogPending={status !== "ready"} />
          ))}
          {filteredProducts.length === 0 && (
            <div className="col-span-full rounded-2xl border border-white/10 bg-white/5 px-6 py-12 text-center">
              <p className="text-white/70">No products in this collection.</p>
              {activeCategory !== "all" && <button type="button" onClick={() => setActiveCategory("all")} className="mt-4 min-h-11 rounded-full border border-white/20 px-5">View all products</button>}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
