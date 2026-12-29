import { useReducer } from "react";
import { CartContext } from "./cartContext";
import { cartKey, cartReducer, DEFAULT_SIZE, remainingStock } from "./cartReducer";

export function CartProvider({ children }) {
  const [cartItems, dispatch] = useReducer(cartReducer, []);
  const isInCart = (id, size = DEFAULT_SIZE) => cartItems.some((item) => item.key === cartKey(id, size));
  const availableQuantity = (product) => remainingStock(cartItems, product);

  const addToCart = (product, size = DEFAULT_SIZE, quantity = 1) =>
    dispatch({ type: "ADD_ITEM", payload: { product, size, quantity } });

  const removeFromCart = (key) => dispatch({ type: "REMOVE_ITEM", payload: key });

  const toggleCartItem = (product) => {
    if (isInCart(product.id)) removeFromCart(cartKey(product.id));
    else addToCart(product);
  };

  const changeQty = (key, qty) => dispatch({ type: "CHANGE_QTY", payload: { key, qty } });
  const clearCart = () => dispatch({ type: "CLEAR_CART" });

  return (
    <CartContext.Provider value={{
      cartItems, isInCart, addToCart, removeFromCart, toggleCartItem, changeQty, clearCart, availableQuantity,
      itemCount: cartItems.reduce((total, item) => total + item.qty, 0),
    }}>
      {children}
    </CartContext.Provider>
  );
}
