import { clearCartJSON, getCartJSON, setCartJSON } from "@/storage/cartStorage";
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
};

export type CartItem = Product & { qty: number };

type CartContextValue = {
  items: CartItem[];
  addToCart: (p: Product, qty: number) => void;
  decreaseQty: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  totalQty: number;
  totalPrice: number;
  loaded: boolean;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  // load persisted cart once
  useEffect(() => {
    (async () => {
      const saved = await getCartJSON<CartItem[]>();
      if (saved) setItems(saved);
      setLoaded(true);
    })();
  }, []);

  // persist whenever items change (after initial load)
  useEffect(() => {
    if (!loaded) return;
    setCartJSON(items);
  }, [items, loaded]);

  const addToCart = (p: Product, qty: number) => {
    setItems((prev) => {
      const found = prev.find((x) => x.id === p.id);
      if (found) return prev.map((x) => (x.id === p.id ? { ...x, qty: x.qty + qty } : x));
      return [...prev, { ...p, qty }];
    });
  };

  const decreaseQty = (productId: string) => {
    setItems((prev) => {
      const found = prev.find((x) => x.id === productId);
      if (!found) return prev;
      if (found.qty <= 1) return prev.filter((x) => x.id !== productId);
      return prev.map((x) => (x.id === productId ? { ...x, qty: x.qty - 1 } : x));
    });
  };

  const removeFromCart = (productId: string) => {
    setItems((prev) => prev.filter((x) => x.id !== productId));
  };

  const clearCart = async () => {
    setItems([]);
    await clearCartJSON();
  };

  const totalQty = useMemo(() => items.reduce((s, x) => s + x.qty, 0), [items]);
  const totalPrice = useMemo(
    () => items.reduce((s, x) => s + x.qty * x.price, 0),
    [items]
  );

  const value: CartContextValue = {
    items,
    addToCart,
    decreaseQty,
    removeFromCart,
    clearCart,
    totalQty,
    totalPrice,
    loaded,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
