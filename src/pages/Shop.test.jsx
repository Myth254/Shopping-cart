// src/pages/Shop.test.jsx
import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import Shop from "./Shop.jsx";
import useProducts from "../hooks/useProducts.js";
import { mockProducts } from "../tests/fixtures.js";
import CartProvider from "../context/CartProvider.jsx";
import { MemoryRouter } from "react-router";

const renderShop = () => render(
  <MemoryRouter>
    <CartProvider><Shop /></CartProvider>
  </MemoryRouter>
);

vi.mock("../hooks/useProducts.js");

describe("Shop (hook mocked)", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("shows a loading message while fetching", () => {
    useProducts.mockReturnValue({ products: [], error: null, loading: true });
    renderShop();

    expect(screen.getByText("Loading products...")).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Our Products" })).not.toBeInTheDocument();
  });

  it("shows an error message when the fetch fails", () => {
    useProducts.mockReturnValue({
      products: [],
      error: new Error("HTTP Error: 500"),
      loading: false,
    });
    renderShop();

    expect(screen.getByText("A network error was encountered")).toBeInTheDocument();
  });

  it("renders a card for every product", () => {
    useProducts.mockReturnValue({ products: mockProducts, error: null, loading: false });
    renderShop();

    expect(screen.getByRole("heading", { name: "Our Products" })).toBeInTheDocument();
    mockProducts.forEach((p) => {
      expect(screen.getByRole("heading", { name: p.title })).toBeInTheDocument();
    });
    expect(screen.getAllByRole("button", { name: "Add To Cart" })).toHaveLength(
      mockProducts.length
    );
  });

  it("renders the heading but no cards for an empty product list", () => {
    useProducts.mockReturnValue({ products: [], error: null, loading: false });
    renderShop();

    expect(screen.getByRole("heading", { name: "Our Products" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Add To Cart" })).not.toBeInTheDocument();
  });
});

describe("Shop (fetch mocked, real hook)", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("loads products from the API and displays them", async () => {
    // Bypass the module mock above and use the real hook
    const actual = await vi.importActual("../hooks/useProducts");
    useProducts.mockImplementation(actual.default);

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: () => Promise.resolve(mockProducts),
      })
    );

    renderShop();

    expect(await screen.findByRole("heading", { name: "Test Backpack" })).toBeInTheDocument();
    expect(screen.queryByText("Loading products...")).not.toBeInTheDocument();
    expect(screen.getAllByRole("img")).toHaveLength(mockProducts.length);
  });
});
