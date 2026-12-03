// src/hooks/useProducts.test.js
import { renderHook, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, afterEach } from "vitest";
import useProducts from "./useProducts.js";
import { mockProducts } from "../tests/fixtures";

const okResponse = (data) => ({
  ok: true,
  status: 200,
  json: () => Promise.resolve(data),
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("useProducts", () => {
  it("starts in a loading state with no products or error", () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {}))); // never resolves

    const { result } = renderHook(() => useProducts());

    expect(result.current.loading).toBe(true);
    expect(result.current.products).toEqual([]);
    expect(result.current.error).toBeNull();
  });

  it("returns products and stops loading on success", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(okResponse(mockProducts)));

    const { result } = renderHook(() => useProducts());

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.products).toEqual(mockProducts);
    expect(result.current.error).toBeNull();
  });

  it("requests the FakeStore products endpoint", async () => {
    const fetchMock = vi.fn().mockResolvedValue(okResponse([]));
    vi.stubGlobal("fetch", fetchMock);

    const { result } = renderHook(() => useProducts());
    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith("https://fakestoreapi.com/products/");
  });

  it("sets an error for a non-OK HTTP response", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 500, json: vi.fn() })
    );

    const { result } = renderHook(() => useProducts());

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.error).toBeInstanceOf(Error);
    expect(result.current.error.message).toBe("HTTP Error: 500");
    expect(result.current.products).toEqual([]);
  });

  it("sets an error when the network request rejects", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Network down")));

    const { result } = renderHook(() => useProducts());

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.error.message).toBe("Network down");
    expect(result.current.products).toEqual([]);
  });
});