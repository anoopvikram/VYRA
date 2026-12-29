export const DEFAULT_SIZE = "M";
export const cartKey = (id, size = DEFAULT_SIZE) => JSON.stringify([String(id), size]);

export function remainingStock(cart, product) {
  const stock = Math.max(0, Math.floor(Number(product.stock) || 0));
  const inCart = cart.reduce((total, item) => String(item.id) === String(product.id) ? total + item.qty : total, 0);
  return Math.max(0, stock - inCart);
}

export function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const { product, size = DEFAULT_SIZE, quantity = 1 } = action.payload;
      const key = cartKey(product.id, size);
      const added = Math.min(remainingStock(state, product), Math.max(0, Math.floor(Number(quantity) || 0)));
      if (!added) return state;
      const existing = state.find((item) => item.key === key);
      if (existing) {
        return state.map((item) => item.key === key
          ? { ...item, ...product, key, size, qty: item.qty + added }
          : item);
      }
      return [...state, { ...product, key, size, qty: added }];
    }
    case "REMOVE_ITEM":
      return state.filter((item) => item.key !== action.payload);
    case "CHANGE_QTY": {
      const { key, qty } = action.payload;
      return state.map((item) => {
        if (item.key !== key) return item;
        const maximum = item.qty + remainingStock(state, item);
        const next = Math.min(maximum, Math.max(1, Math.floor(Number(qty) || 1)));
        return { ...item, qty: next };
      });
    }
    case "CLEAR_CART":
      return [];
    default:
      return state;
  }
}
