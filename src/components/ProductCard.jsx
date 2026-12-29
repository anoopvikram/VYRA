import { IoMdHeartEmpty, IoMdHeart } from "react-icons/io";
import { FiCheck } from "react-icons/fi";
import { useCart } from "../context/cartContext";
import { Link } from "react-router-dom";
import { DEFAULT_SIZE } from "../context/cartReducer";

export default function ProductCard({ product, liked, onToggleLike, catalogPending = false }) {
  const { isInCart, toggleCartItem, availableQuantity } = useCart();
  const added = isInCart(product.id);
  const unavailable = !added && availableQuantity(product) === 0;

  return (
    <article className="group relative flex h-full min-w-0 flex-col rounded-2xl border border-white/10 bg-white/5 p-2.5 shadow-md transition-colors hover:border-white/25 sm:p-4">
      <Link
        to={`/product/${product.id}`}
        className="relative min-w-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        aria-label={`View ${product.name}`}
      >
        <div className="flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-gray-400/20">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <h3 className="mt-3 break-words text-base font-semibold leading-snug text-white sm:text-lg">
          {product.name}
        </h3>
      </Link>

      <button
        type="button"
        aria-label={liked ? `Unlike ${product.name}` : `Like ${product.name}`}
        aria-pressed={liked}
        onClick={() => onToggleLike(product.id)}
        className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-full bg-gray-900/85 text-xl text-white shadow-sm transition hover:bg-gray-800 sm:right-5 sm:top-5"
      >
        {liked ? <IoMdHeart className="text-white" /> : <IoMdHeartEmpty />}
      </button>

      <p className="mt-1 text-xs capitalize text-gray-300 sm:text-sm">{product.category} collection</p>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
        <span className="text-base font-bold tabular-nums text-white sm:text-lg">₹{product.price}</span>
        <button
          type="button"
          disabled={!added && (catalogPending || unavailable)}
          aria-label={added ? `Remove ${product.name} size ${DEFAULT_SIZE} from cart` : `Add ${product.name} size ${DEFAULT_SIZE} to cart`}
          aria-pressed={added}
          title={catalogPending && !added ? "Waiting for current price and stock" : undefined}
          onClick={() => toggleCartItem(product)}
          className={`inline-flex min-h-11 min-w-0 items-center justify-center gap-1 rounded-full px-3 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50 max-[399px]:w-full ${added ? "bg-white text-black" : "border border-white/20 text-white hover:bg-white/10"}`}
        >
          {added ? <><FiCheck aria-hidden="true" /> Added</> : unavailable ? "Unavailable" : `Add (${DEFAULT_SIZE})`}
        </button>
      </div>
    </article>
  );
}
