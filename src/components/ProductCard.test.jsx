// src/components/ProductCard.test.jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import ProductCard from "./ProductCard.jsx";
import { makeProduct } from "../tests/fixtures.js";
import CartProvider from "../context/CartProvider.jsx";
import { MemoryRouter } from "react-router";

const renderProductCard = (product) => render(
  <MemoryRouter>
    <CartProvider><ProductCard product={product} /></CartProvider>
  </MemoryRouter>
);

const getPlus = () => screen.getByRole("button", { name: "+" });
const getMinus = () => screen.getByRole("button", { name: "-" });
const expectQuantity = (n) =>
  expect(screen.getByTestId("quantity")).toHaveTextContent(new RegExp(`^${n}$`));

describe("ProductCard", () => {
  it("renders the product details", () => {
    const product = makeProduct();
    renderProductCard(product);

    expect(screen.getByRole("heading", { name: product.title })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: product.title })).toHaveAttribute(
      "src",
      product.image
    );
    expect(screen.getByText(product.description)).toBeInTheDocument();
    expect(screen.getByText(`$${product.price.toFixed(2)}`)).toBeInTheDocument();
  });

  it("starts at quantity 1 with the decrement button disabled", () => {
    renderProductCard(makeProduct());

    expectQuantity(1);
    expect(getMinus()).toBeDisabled();
    expect(getPlus()).toBeEnabled();
  });

  it("increments and decrements the quantity", async () => {
    const user = userEvent.setup();
    renderProductCard(makeProduct({ rating: { rate: 4, count: 10 } }));

    await user.click(getPlus());
    await user.click(getPlus());
    expectQuantity(3);

    await user.click(getMinus());
    expectQuantity(2);
  });

  it("never lets the quantity go below 1", async () => {
    const user = userEvent.setup();
    renderProductCard(makeProduct());

    await user.click(getMinus()); // disabled, so nothing should happen
    expectQuantity(1);
  });

  it("lets the user select up to the full stock, and no more", async () => {
    const user = userEvent.setup();
    renderProductCard(makeProduct({ rating: { rate: 4, count: 3 } }));

    for (let i = 0; i < 5; i++) {
      if (getPlus().disabled) break;
      await user.click(getPlus());
    }

    expectQuantity(3);
    expect(getPlus()).toBeDisabled();
  });

  it("shows an out-of-stock message and disables the controls when count is 0", () => {
    renderProductCard(makeProduct({ rating: { rate: 4, count: 0 } }));

    expect(screen.getByText("Out of Stock")).toBeInTheDocument();
    expect(getPlus()).toBeDisabled();
    expect(getMinus()).toBeDisabled();
  });

  it("shows the remaining stock when items are available", () => {
    renderProductCard(makeProduct({ rating: { rate: 4, count: 7 } }));

    expect(screen.getByText("In Stock: 7")).toBeInTheDocument();
  });
});
