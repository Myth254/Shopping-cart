// src/test/fixtures.js
export const makeProduct = (overrides = {}) => ({
  id: 1,
  title: "Test Backpack",
  price: 109.95,
  description: "A sturdy backpack",
  category: "men's clothing",
  image: "https://example.com/backpack.jpg",
  rating: { rate: 3.9, count: 5 },
  ...overrides,
});

export const mockProducts = [
  makeProduct({ id: 1, title: "Test Backpack" }),
  makeProduct({ id: 2, title: "Test Jacket", price: 55.99 }),
  makeProduct({ id: 3, title: "Test Ring", price: 695 }),
];