import test from "node:test";
import assert from "node:assert/strict";
import { cartReducer, cartKey, remainingStock } from "../src/context/cartReducer.js";

const product = { id: 1, name: "Tee", price: 999, stock: 4 };
const add = (state, size, quantity) => cartReducer(state, { type: "ADD_ITEM", payload: { product, size, quantity } });

test("quick add defaults to M, and repeated adds merge the same size", () => {
  const first = add([], undefined, 1);
  const next = add(first, "M", 2);
  assert.equal(next.length, 1);
  assert.equal(next[0].size, "M");
  assert.equal(next[0].qty, 3);
});

test("different sizes stay separate and share total stock limit", () => {
  const state = add(add([], "M", 2), "L", 5);
  assert.equal(state.length, 2);
  assert.equal(state[1].qty, 2);
  assert.equal(remainingStock(state, product), 0);
  assert.deepEqual(add(state, "XL", 1), state);
});

test("quantity changes clamp to available stock and at least one", () => {
  const state = add(add([], "M", 1), "L", 2);
  const increased = cartReducer(state, { type: "CHANGE_QTY", payload: { key: cartKey(1,"M"), qty: 10 } });
  assert.equal(increased[0].qty, 2);
  const decreased = cartReducer(increased, { type: "CHANGE_QTY", payload: { key: cartKey(1,"M"), qty: 0 } });
  assert.equal(decreased[0].qty, 1);
});

test("remove operates on the selected size only; clear empties everything", () => {
  const state = add(add([], "M", 1), "XL", 1);
  const remaining = cartReducer(state, { type: "REMOVE_ITEM", payload: cartKey(1,"M") });
  assert.equal(remaining.length, 1);
  assert.equal(remaining[0].size, "XL");
  assert.deepEqual(cartReducer(remaining, { type: "CLEAR_CART" }), []);
});
