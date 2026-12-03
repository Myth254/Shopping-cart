import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CartContext } from "../context/CartContext.jsx";
import CartItem from "./CartItem.jsx";

const item = {
  id: 7,
  title: "Test Backpack",
  price: 25.5,
  image: "/backpack.png",
  stock: 5,
  quantity: 2,
};

const renderCartItem = (cartItem = item) => {
  const dispatch = vi.fn();
  render(
    <CartContext.Provider value={{ dispatch }}>
      <ul><CartItem item={cartItem} /></ul>
    </CartContext.Provider>
  );
  return dispatch;
};

describe("CartItem", () => {
  it("renders item details and the line total", () => {
    renderCartItem();

    expect(screen.getByRole("heading", { name: item.title })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: item.title })).toHaveAttribute("src", item.image);
    expect(screen.getByText("25.50 each")).toBeInTheDocument();
    expect(screen.getByText("51.00")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("dispatches quantity changes and prevents going below one or above stock", async () => {
    const user = userEvent.setup();
    const dispatch = renderCartItem();

    await user.click(screen.getByRole("button", { name: `Increase quantity of ${item.title}` }));
    expect(dispatch).toHaveBeenCalledWith({ type: "SET_QUANTITY", id: item.id, quantity: 3 });
    await user.click(screen.getByRole("button", { name: `Decrease quantity of ${item.title}` }));
    expect(dispatch).toHaveBeenCalledWith({ type: "SET_QUANTITY", id: item.id, quantity: 1 });
  });

  it("disables quantity controls at the minimum and stock limit", () => {
    const { unmount } = render(
      <CartContext.Provider value={{ dispatch: vi.fn() }}>
        <ul><CartItem item={{ ...item, quantity: 1 }} /></ul>
      </CartContext.Provider>
    );
    expect(screen.getByRole("button", { name: `Decrease quantity of ${item.title}` })).toBeDisabled();
    unmount();

    render(
      <CartContext.Provider value={{ dispatch: vi.fn() }}>
        <ul><CartItem item={{ ...item, quantity: item.stock }} /></ul>
      </CartContext.Provider>
    );
    expect(screen.getByRole("button", { name: `Increase quantity of ${item.title}` })).toBeDisabled();
  });

  it("dispatches the remove action", async () => {
    const user = userEvent.setup();
    const dispatch = renderCartItem();

    await user.click(screen.getByRole("button", { name: "Remove" }));
    expect(dispatch).toHaveBeenCalledWith({ type: "REMOVE_ITEM", id: item.id });
  });
});
