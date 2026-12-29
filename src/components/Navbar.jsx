import { useEffect, useId, useState } from "react";
import { FiMenu, FiShoppingBag, FiX } from "react-icons/fi";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useCart } from "../context/cartContext";

export const Navbar = () => {
  const location = useLocation();
  const { itemCount } = useCart();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const home = location.pathname === "/";
  const close = () => setOpen(false);
  const scrollTo = (id) => {
    close();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    if (!open) return;
    const handleKey = (event) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open]);

  const navItems = (
    <>
      {home ? (
        <button type="button" onClick={() => scrollTo("about")} className="nav-link text-left">About</button>
      ) : (
        <NavLink to="/about" onClick={close} className="nav-link">About</NavLink>
      )}
      <NavLink to="/collections" onClick={close} className="nav-link">Collections</NavLink>
      <button type="button" onClick={() => scrollTo("contact")} className="nav-link text-left">Contact</button>
    </>
  );

  return (
    <nav aria-label="Main navigation" className={`${home ? "absolute bg-gray-900/15" : "relative bg-gray-900 border-b border-white/10"} inset-x-0 top-0 z-[60] w-full text-gray-200`}>
      <div className="mx-auto flex min-h-[72px] max-w-[1600px] items-center justify-between gap-3 px-3 py-2 sm:px-6 lg:px-8">
        <Link to="/" aria-label="VYRA home" onClick={close} className="shrink-0 rounded-xl focus-visible:outline-2 focus-visible:outline-white">
          <img src="/logo.png" alt="VYRA" className="size-12 rounded-xl sm:size-14" />
        </Link>
        <div className="hidden items-center gap-6 md:flex lg:gap-9">
          {navItems}
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <NavLink to="/cart" onClick={close} aria-label={`Cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`} className="relative flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-medium hover:bg-white/10">
            <FiShoppingBag className="size-5" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            {itemCount > 0 && <span className="min-w-5 rounded-full bg-white px-1.5 py-0.5 text-center text-xs font-semibold text-gray-900">{itemCount}</span>}
          </NavLink>
          <button type="button" disabled title="Sign in is not available yet" className="hidden min-h-11 rounded-full border border-white/25 px-4 text-sm text-gray-400 md:block disabled:cursor-not-allowed">Sign In</button>
          <button type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-controls={menuId} aria-expanded={open} onClick={() => setOpen(!open)} className="grid size-11 place-items-center rounded-full border border-white/15 hover:bg-white/10 md:hidden">
            {open ? <FiX className="size-5" /> : <FiMenu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div id={menuId} className="absolute inset-x-2 top-full z-50 flex flex-col gap-1 rounded-2xl border border-white/15 bg-gray-900 p-3 shadow-xl md:hidden">
          {navItems}
          <button type="button" disabled className="nav-link text-left text-gray-500 disabled:cursor-not-allowed">Sign In (coming soon)</button>
        </div>
      )}
    </nav>
  );
};
