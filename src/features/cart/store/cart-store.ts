"use client";

import { useEffect, useState } from "react";

export interface CartItem {
  id: string;
  slug: string;
  title: string;
  size: string;
  color: string;
  price: number;
  quantity: number;
  imageUrl: string;
}

const INITIAL_CART_ITEMS: CartItem[] = [];

const STORAGE_KEY = "shopco_cart_v2";
const SYNC_EVENT = "shopco_cart_updated";

function loadCart(): CartItem[] {
  if (typeof window === "undefined") return INITIAL_CART_ITEMS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw !== null ? (JSON.parse(raw) as CartItem[]) : INITIAL_CART_ITEMS;
  } catch {
    return INITIAL_CART_ITEMS;
  }
}

function saveCart(items: CartItem[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event(SYNC_EVENT));
}

export function useCartStore() {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    setItems(loadCart());
    const onSync = () => setItems(loadCart());
    window.addEventListener(SYNC_EVENT, onSync);
    window.addEventListener("storage", onSync);
    return () => {
      window.removeEventListener(SYNC_EVENT, onSync);
      window.removeEventListener("storage", onSync);
    };
  }, []);

  const updateQuantity = (id: string, nextQty: number) => {
    const next = loadCart().map((item) =>
      item.id === id ? { ...item, quantity: nextQty } : item
    );
    saveCart(next);
    setItems(next);
  };

  const removeItem = (id: string) => {
    const next = loadCart().filter((item) => item.id !== id);
    saveCart(next);
    setItems(next);
  };

  const addItem = (item: Omit<CartItem, "id">) => {
    const current = loadCart();
    const existing = current.find(
      (i) =>
        i.slug === item.slug &&
        i.size === item.size &&
        i.color === item.color
    );
    const next = existing
      ? current.map((i) =>
          i.id === existing.id
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        )
      : [
          ...current,
          {
            ...item,
            id: `cart-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          },
        ];
    saveCart(next);
    setItems(next);
  };

  const clearCart = () => {
    saveCart([]);
    setItems([]);
  };

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return { items, totalCount, addItem, updateQuantity, removeItem, clearCart };
}
