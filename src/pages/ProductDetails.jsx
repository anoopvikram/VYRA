import { useCatalog } from "../context/catalogContext";
import CatalogStatus from "../components/CatalogStatus";
import { useState } from "react";
import { FiArrowLeft, FiMinus, FiPlus, FiShoppingBag } from "react-icons/fi";
import { Link, useNavigate, useParams } from "react-router-dom";
import ImageGallery from "../components/ImageGallery";
import { useCart } from "../context/cartContext";
import { useToast } from "../context/toastContext";
import { DEFAULT_SIZE } from "../context/cartReducer";

const sizes = ["S", "M", "L", "XL", "XXL"];

const ProductDetails = () => {
  const { id } = useParams();
  const { products, status } = useCatalog();
  const product = products.find((item) => String(item.id) === id);
  if (!product) {
    return (
      <main className="page-shell flex flex-col items-center justify-center gap-3 text-center">
        {status === "ready" ? "Product not found." : status === "loading" ? "Loading product…" : "Unable to load this product."}
        <CatalogStatus />
        <Link to="/collections" className="mt-4 min-h-11 rounded-full border border-white/20 px-5 py-3 text-sm">Browse collections</Link>
      </main>
    );
  }
  return <ProductDetailContent key={id} product={product} status={status} />;
};

function ProductDetailContent({ product, status }) {
  const navigate = useNavigate();
  const { addToCart, availableQuantity } = useCart();
  const { showToast } = useToast();
  const [selectedSize, setSelectedSize] = useState(DEFAULT_SIZE);
  const [quantity, setQuantity] = useState(1);
  const available = availableQuantity(product);
  const selectedQuantity = Math.max(1, Math.min(quantity, available));
  const canAdd = status === "ready" && available > 0;

  const handleAdd = () => {
    if (!canAdd) return;
    addToCart(product, selectedSize, selectedQuantity);
    showToast({ message: `${selectedQuantity} × ${product.name} (size ${selectedSize}) added to your cart.` });
    setQuantity(1);
  };

  return (
    <main className="page-shell">
      <div className="mx-auto max-w-6xl">
        <button type="button" onClick={() => window.history.state?.idx > 0 ? navigate(-1) : navigate("/collections")} className="mb-4 inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-white/75 hover:bg-white/10 hover:text-white">
          <FiArrowLeft /> Back
        </button>
        <div className="grid min-w-0 grid-cols-1 items-start gap-4 lg:grid-cols-2 lg:gap-8">
          <div className="min-w-0 rounded-2xl border border-white/10 bg-white/5 p-2.5 sm:p-4">
            <ImageGallery images={[product.image]} productName={product.name} />
          </div>

          <div className="min-w-0 rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6 lg:p-8">
            <p className="text-sm uppercase tracking-[0.15em] text-white/60">{product.category}</p>
            <h1 className="mt-2 break-words text-3xl font-bold text-white sm:text-4xl">{product.name}</h1>
            <CatalogStatus />
            <p className="mt-4 text-2xl font-bold tabular-nums text-white sm:text-3xl">₹{product.price}</p>
            <p className="mt-4 break-words leading-relaxed text-white/70">{product.description || "Premium cotton t-shirt designed for everyday comfort and effortless style."}</p>
            <span className={`mt-5 inline-flex rounded-full border px-3 py-1.5 text-sm ${status !== "ready" ? "border-white/15 bg-white/5 text-white/70" : product.stock > 0 ? "border-green-500/20 bg-green-500/10 text-green-400" : "border-red-500/20 bg-red-500/10 text-red-400"}`}>
              {status !== "ready" ? `Last known stock: ${product.stock ?? "Unknown"}` : product.stock > 0 ? `In stock (${product.stock})` : "Out of stock"}
            </span>

            <div className="mt-6">
              <h2 className="mb-3 text-base font-semibold text-white">Select size</h2>
              <div role="group" aria-label="Select size" className="flex flex-wrap gap-2">
                {sizes.map((size) => (
                  <button type="button" key={size} aria-pressed={selectedSize === size} onClick={() => setSelectedSize(size)}
                    className={`h-12 min-w-12 rounded-xl border px-2 text-sm transition sm:h-14 sm:min-w-14 ${selectedSize === size ? "border-white bg-white font-semibold text-black" : "border-white/15 bg-white/5 text-white hover:border-white/40"}`}>{size}</button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <h2 className="mb-3 font-semibold text-white">Quantity</h2>
              <div className="inline-flex items-center overflow-hidden rounded-xl border border-white/15 bg-white/5">
                <button type="button" aria-label="Decrease quantity" disabled={selectedQuantity <= 1} onClick={() => setQuantity(selectedQuantity - 1)} className="grid size-12 place-items-center hover:bg-white/10 disabled:opacity-35"><FiMinus /></button>
                <span aria-live="polite" className="min-w-10 text-center font-semibold tabular-nums">{selectedQuantity}</span>
                <button type="button" aria-label="Increase quantity" disabled={!canAdd || selectedQuantity >= available} onClick={() => setQuantity(selectedQuantity + 1)} className="grid size-12 place-items-center hover:bg-white/10 disabled:opacity-35"><FiPlus /></button>
              </div>
            </div>
            <button type="button" disabled={!canAdd} onClick={handleAdd} className="mt-7 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 font-semibold text-black transition hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50">
              <FiShoppingBag /> {status !== "ready" ? "Checking availability…" : available === 0 ? "Unavailable" : "Add to cart"}
            </button>
            <Link to="/cart" className="mt-3 flex min-h-11 items-center justify-center rounded-xl border border-white/15 text-sm text-white/90 hover:bg-white/10">View cart</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
export default ProductDetails;
