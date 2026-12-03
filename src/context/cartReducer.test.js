import { describe, expect, it } from "vitest";
import { cartReducer, initialCart } from "./cartReducer.jsx";

const product = {
  id: 7,
  title: "Test Backpack",
  price: 25.5,
  image: "/backpack.png",
  rating: { rate: 4, count: 5 },
};

describe("cartReducer", () => {
  it("starts with an empty cart", () => {
    expect(initialCart).toEqual([]);
  });

  it("adds a product with its selected quantity and cart details", () => {
    expect(cartReducer([], { type: "ADD_ITEM", product, quantity: 2 })).toEqual([
      { id: product.id, title: product.title, price: product.price, image: product.image, stock: 5, quantity: 2 },
    ]);
  });

  it("does not add an out-of-stock product", () => {
    expect(cartReducer([], { type: "ADD_ITEM", product: { ...product, rating: { ...product.rating, count: 0 } }, quantity: 1 })).toEqual([]);
  });

  it("combines quantities for existing products and caps them at stock", () => {
    const cart = cartReducer([], { type: "ADD_ITEM", product, quantity: 4 });
    expect(cartReducer(cart, { type: "ADD_ITEM", product, quantity: 4 })[0].quantity).toBe(5);
  });

  it("clamps a requested quantity between one and available stock", () => {
    const cart = [{ id: product.id, quantity: 2, stock: 5 }];
    expect(cartReducer(cart, { type: "SET_QUANTITY", id: product.id, quantity: 0 })[0].quantity).toBe(1);
    expect(cartReducer(cart, { type: "SET_QUANTITY", id: product.id, quantity: 8 })[0].quantity).toBe(5);
  });

  it("removes the selected product", () => {
    const cart = [{ id: 7 }, { id: 8 }];
    expect(cartReducer(cart, { type: "REMOVE_ITEM", id: 7 })).toEqual([{ id: 8 }]);
  });

  it("clears the cart", () => {
    expect(cartReducer([{ id: 7 }], { type: "CLEAR_CART" })).toEqual([]);
  });

  it("throws for an unknown action", () => {
    expect(() => cartReducer([], { type: "UNKNOWN" })).toThrow("Unknown action: UNKNOWN");
  });
});
