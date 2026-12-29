import React, { useLayoutEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";

import { Home } from "./pages/Home";
import { About } from "./pages/About";
import Products from "./pages/Products";
import Collections from "./pages/Collections";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";

function ScrollToTop() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />

      <Routes>
        {/* Home = scrollable single page */}
        <Route
          path="/"
          element={
            <>
              <Home />
              <Products />
              <About />
            </>
          }
        />

        {/* Collections page */}
        <Route path="/collections" element={<Collections />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/about" element={<About />} />

        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>

      <Footer />
    </Router>
  );
};
