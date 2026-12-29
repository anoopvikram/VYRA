import { useMemo, useState } from "react";
import { FiPlus, FiMinus, FiShoppingBag, FiTrash2 } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useCart } from "../context/cartContext";
import { useToast } from "../context/toastContext";

export default function Cart() {
  const [voucher, setVoucher] = useState("");
  const [voucherApplied, setVoucherApplied] = useState(false);
  const [voucherError, setVoucherError] = useState("");
  const { cartItems, itemCount, removeFromCart, changeQty, clearCart, availableQuantity } = useCart();
  const { showToast } = useToast();

  const subtotal = useMemo(() => cartItems.reduce((sum, item) => sum + item.price * item.qty, 0), [cartItems]);
  const discount = voucherApplied ? Math.round(subtotal * 0.1) : 0;
  const delivery = subtotal > 0 ? 50 : 0;
  const total = subtotal - discount + delivery;

  const applyVoucher = (event) => {
    event.preventDefault();
    const valid = voucher.trim().toUpperCase() === "DISCOUNT10";
    setVoucherApplied(valid);
    setVoucherError(valid ? "" : "Enter a valid voucher code.");
  };

  const handleCheckout = () => {
    if (!cartItems.length) return;
    clearCart();
    setVoucher("");
    setVoucherApplied(false);
    setVoucherError("");
    showToast({ message: "Demo checkout complete. No payment was taken." });
  };

  return (
    <main className="page-shell">
      <div className="mx-auto max-w-6xl">
        <header className="mb-5 flex flex-wrap items-center justify-between gap-2 sm:mb-8">
          <h1 className="text-2xl font-extrabold sm:text-3xl">Shopping Cart</h1>
          <Link to="/collections" className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-4 text-sm text-gray-200 hover:bg-white/10">Continue shopping</Link>
        </header>

        <div className="grid min-w-0 grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(280px,340px)] lg:gap-6">
          <div className="min-w-0 space-y-4">
            <section aria-label="Cart items" className="min-w-0 rounded-2xl border border-white/10 bg-gray-900 p-3 sm:p-5">
              <div className="mb-2 flex items-center justify-between gap-2 px-1">
                <h2 className="font-semibold text-white">Your items</h2>
                <span className="text-sm text-white/65" aria-live="polite">{itemCount} {itemCount === 1 ? "item" : "items"}</span>
              </div>

              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center gap-3 py-10 text-center sm:py-16">
                  <span className="grid size-14 place-items-center rounded-full border border-white/15 bg-white/5 text-white/70"><FiShoppingBag size={24} /></span>
                  <p className="text-lg font-semibold">Your cart is empty</p>
                  <Link to="/collections" className="mt-2 inline-flex min-h-11 items-center rounded-full bg-white px-5 font-semibold text-gray-900">Browse collections</Link>
                </div>
              ) : (
                <>
                  <div aria-hidden="true" className="hidden grid-cols-[minmax(0,1fr)_128px_85px_44px] gap-3 border-b border-white/10 px-1 py-3 text-xs font-medium uppercase tracking-wide text-white/55 sm:grid">
                    <span>Product</span><span className="text-center">Quantity</span><span className="text-right">Total</span><span className="sr-only">Remove</span>
                  </div>
                  <ul className="divide-y divide-white/10">
                    {cartItems.map((item) => {
                      const maxed = availableQuantity(item) === 0;
                      return (
                        <li key={item.key} className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 px-1 py-4 sm:grid-cols-[minmax(0,1fr)_128px_85px_44px] sm:gap-y-0">
                          <Link to={`/product/${item.id}`} className="col-start-1 row-start-1 flex min-w-0 items-center gap-3 rounded-xl">
                            <img src={item.image} alt="" className="size-[68px] shrink-0 rounded-lg border border-white/10 bg-white/5 object-cover sm:size-[72px]" />
                            <div className="min-w-0">
                              <h3 className="break-words font-semibold leading-snug text-white sm:text-base">{item.name}</h3>
                              <p className="mt-1 text-xs text-white/65">Size {item.size} · ₹{item.price} each</p>
                            </div>
                          </Link>
                          <div className="col-start-1 row-start-2 flex items-center sm:col-start-2 sm:row-start-1 sm:justify-center">
                            <div className="inline-flex h-11 items-center overflow-hidden rounded-full border border-white/15 bg-black/20">
                              <button type="button" aria-label={`Decrease quantity of ${item.name} size ${item.size}`} disabled={item.qty <= 1} onClick={() => changeQty(item.key, item.qty - 1)} className="grid size-11 shrink-0 place-items-center hover:bg-white/10 disabled:opacity-35"><FiMinus /></button>
                              <span className="min-w-6 text-center font-semibold tabular-nums" aria-live="polite">{item.qty}</span>
                              <button type="button" aria-label={`Increase quantity of ${item.name} size ${item.size}`} disabled={maxed} onClick={() => changeQty(item.key, item.qty + 1)} className="grid size-11 shrink-0 place-items-center hover:bg-white/10 disabled:opacity-35"><FiPlus /></button>
                            </div>
                          </div>
                          <div className="col-start-2 row-start-2 text-right sm:col-start-3 sm:row-start-1">
                            <span className="block text-[10px] uppercase tracking-wider text-white/55 sm:hidden">Total</span>
                            <span className="font-semibold tabular-nums text-white">₹{item.price * item.qty}</span>
                          </div>
                          <button type="button" aria-label={`Remove ${item.name} size ${item.size}`} onClick={() => removeFromCart(item.key)} className="col-start-2 row-start-1 grid size-11 place-items-center justify-self-end rounded-full border border-white/10 text-white/80 hover:border-red-400/40 hover:bg-red-500/10 hover:text-red-300 sm:col-start-4">
                            <FiTrash2 className="size-[18px]" />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}
            </section>

            <details className="group rounded-2xl border border-white/10 bg-gray-900 p-4 text-sm text-white/70 sm:p-5">
              <summary className="min-h-11 cursor-pointer leading-relaxed marker:text-white/50">90-day limited warranty against manufacturing defects</summary>
              <p className="mt-2 border-t border-white/10 pt-3 text-white/60">Warranty details are not available yet.</p>
            </details>
          </div>

          <aside className="min-w-0 rounded-2xl border border-white/10 bg-gray-900 p-4 sm:p-6 lg:sticky lg:top-5">
            <h2 className="text-xl font-bold">Order summary</h2>
            <form onSubmit={applyVoucher} className="mt-5">
              <label htmlFor="voucher" className="text-sm font-medium text-white/75">Discount voucher</label>
              <div className="mt-2 flex min-w-0 gap-2">
                <input id="voucher" value={voucher} onChange={(event) => {
                  setVoucher(event.target.value); setVoucherApplied(false); setVoucherError("");
                }} aria-invalid={Boolean(voucherError)} aria-describedby={voucherError || voucherApplied ? "voucher-feedback" : undefined} placeholder="Enter code"
                  className="min-h-11 min-w-0 flex-1 rounded-xl border border-white/15 bg-black/20 px-3 text-sm text-white placeholder:text-white/45" />
                <button type="submit" disabled={!voucher.trim() || cartItems.length === 0} className="min-h-11 shrink-0 rounded-xl border border-white/15 bg-white/10 px-4 text-sm font-semibold hover:bg-white/20 disabled:opacity-40">Apply</button>
              </div>
              {voucherError && <p id="voucher-feedback" role="alert" className="mt-2 text-xs text-red-300">{voucherError}</p>}
              {voucherApplied && <p id="voucher-feedback" className="mt-2 text-xs text-green-300" role="status">10% discount applied.</p>}
            </form>
            <dl className="mt-5 space-y-3 border-t border-white/10 pt-5 text-sm text-white/75">
              <div className="flex justify-between gap-3"><dt>Subtotal</dt><dd className="tabular-nums">₹{subtotal}</dd></div>
              <div className="flex justify-between gap-3"><dt>Discount{voucherApplied ? " (10%)" : ""}</dt><dd className="tabular-nums">−₹{discount}</dd></div>
              <div className="flex justify-between gap-3"><dt>Delivery fee</dt><dd className="tabular-nums">₹{delivery}</dd></div>
              <div className="flex justify-between gap-3 border-t border-white/10 pt-4 text-lg font-bold text-white"><dt>Total</dt><dd className="tabular-nums">₹{total}</dd></div>
            </dl>
            <button type="button" disabled={cartItems.length === 0} onClick={handleCheckout} className="mt-5 min-h-12 w-full rounded-xl bg-white px-4 py-3 font-semibold text-gray-900 hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40">Checkout now</button>
            <p className="mt-3 text-center text-xs text-white/50">Demo checkout · No payment is processed</p>
          </aside>
        </div>
      </div>
    </main>
  );
}
