import { useWishlist } from "../context/wishlistContext";
import { useCatalog } from "../context/catalogContext";
import CatalogStatus from "../components/CatalogStatus";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";

export default function Products() {
  const { isLiked, toggleLike } = useWishlist();
  const { products: catalog, status } = useCatalog();
  const products = catalog.filter((product) => product.featured);

  return (
    <section className="w-full bg-gradient-to-b from-gray-900 to-gray-800 px-3 py-10 text-white sm:px-6 sm:py-14 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <header>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-2xl font-extrabold sm:text-3xl">Featured Collections</h2>
            <span className="shrink-0 rounded-full bg-black/30 px-3 py-1 text-xs font-medium text-gray-200 sm:text-sm">{products.length} items</span>
          </div>
          <p className="mt-2 text-sm text-white/80">Choose your style.</p>
          <CatalogStatus />
        </header>

        <div className="catalog-grid mt-6 sm:mt-8 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} liked={isLiked(product.id)} onToggleLike={toggleLike} catalogPending={status !== "ready"} />
          ))}
          {products.length === 0 && <p className="col-span-full py-8 text-center text-white/60">No featured products.</p>}
        </div>

        <div className="mt-8 flex justify-center">
          <Link to="/collections" className="inline-flex min-h-11 items-center rounded-full border border-white/20 bg-white/10 px-6 text-white hover:bg-white/20">Show more</Link>
        </div>
      </div>
    </section>
  );
}
