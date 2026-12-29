import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {App} from './App.jsx'
import { WishlistProvider } from "./context/WishlistProvider";
import { CatalogProvider } from "./context/CatalogProvider";
import { CartProvider } from "./context/CartContext";
import { ToastProvider } from './context/ToastContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ToastProvider>
    <CartProvider>
      <CatalogProvider>
        <WishlistProvider>
          <App />
        </WishlistProvider>
      </CatalogProvider>
    </CartProvider>
    </ToastProvider>
  </StrictMode>,
)
