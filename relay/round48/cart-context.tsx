import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

import {
  getCart,
  addToCart as addToCartFn,
  updateCartItem as updateCartItemFn,
  removeCartItem as removeCartItemFn,
} from "./api/cart.functions";
import type { CartItemView, CartSummary } from "./api/cart.functions";

interface CartContextValue {
  items: CartItemView[];
  itemCount: number;
  subtotalCents: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (productId: number, quantity?: number) => Promise<void>;
  updateItem: (productId: number, quantity: number) => Promise<void>;
  removeItem: (productId: number) => Promise<void>;
  refresh: () => Promise<void>;
  isAdding: boolean;
  lastError: string | null;
}

const EMPTY_SUMMARY: CartSummary = { items: [], itemCount: 0, subtotalCents: 0 };

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [summary, setSummary] = useState<CartSummary>(EMPTY_SUMMARY);
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [isAdding, setAdding] = useState(false);
  const [lastError, setLastError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      const result = await getCart();
      setSummary(result);
    } catch {
      // Keep whatever we had; the cart simply won't update this time.
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const addItem = useCallback(async (productId: number, quantity = 1) => {
    setAdding(true);
    setLastError(null);
    try {
      const result = await addToCartFn({ data: { productId, quantity } });
      setSummary(result);
      setDrawerOpen(true);
    } catch (error) {
      setLastError(error instanceof Error ? error.message : "Could not add this to your bag.");
    } finally {
      setAdding(false);
    }
  }, []);

  const updateItem = useCallback(async (productId: number, quantity: number) => {
    const result = await updateCartItemFn({ data: { productId, quantity } });
    setSummary(result);
  }, []);

  const removeItem = useCallback(async (productId: number) => {
    const result = await removeCartItemFn({ data: { productId } });
    setSummary(result);
  }, []);

  return (
    <CartContext.Provider
      value={{
        items: summary.items,
        itemCount: summary.itemCount,
        subtotalCents: summary.subtotalCents,
        isDrawerOpen,
        openDrawer: () => setDrawerOpen(true),
        closeDrawer: () => setDrawerOpen(false),
        addItem,
        updateItem,
        removeItem,
        refresh,
        isAdding,
        lastError,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
