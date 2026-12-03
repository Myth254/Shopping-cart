import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { CartContext } from "../context/CartContext.jsx";
import Cart from "./Cart.jsx";

const cartItem = {
  id: 7,
  title: "Test Backpack",
  price: 25.5,
  image: "/backpack.png",
  stock: 5,
  quantity: 2,
};

const renderCart = ({ cart = [], totalItems = 0, totalPrice = 0 } = {}) => {
  const dispatch = vi.fn();
  render(
    <MemoryRouter>
      <CartContext.Provider value={{ cart, totalItems, totalPrice, dispatch }}>
        <Cart />
      </CartContext.Provider>
    </MemoryRouter>
  );
  return dispatch;
};

describe("Cart page", () => {
  it("shows the empty state and a link to the shop", () => {
    renderCart();

    expect(screen.getByRole("heading", { name: "Your Cart" })).toBeInTheDocument();
    expect(screen.getByText("Your cart is empty.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Go to shop" })).toHaveAttribute("href", "/shop-page");
  });

  it("renders cart items and the totals", () => {
    renderCart({ cart: [cartItem], totalItems: 2, totalPrice: 51 });

    expect(screen.getByRole("heading", { name: cartItem.title })).toBeInTheDocument();
    expect(screen.getByText("Items: 2")).toBeInTheDocument();
    expect(screen.getByText("Total: 51.00")).toBeInTheDocument();
  });

  it("dispatches CLEAR_CART when the clear button is clicked", async () => {
    const user = userEvent.setup();
    const dispatch = renderCart({ cart: [cartItem], totalItems: 2, totalPrice: 51 });

    await user.click(screen.getByRole("button", { name: "Clear cart" }));
    expect(dispatch).toHaveBeenCalledWith({ type: "CLEAR_CART" });
  });
});
