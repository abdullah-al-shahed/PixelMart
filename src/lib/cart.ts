"use client";

import { useSyncExternalStore } from "react";

export interface CartItem {
  productId: string;
  name: string;
  thumbnail: string;
  price: number;
  finalPrice: number;
  sellerId: string;
  sellerName: string;
  fileType: string;
}

const KEY = "pixelmart-cart";
const EMPTY: CartItem[] = [];
const listeners = new Set<() => void>();
let cache: CartItem[] | null = null;

function read(): CartItem[] {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : EMPTY;
    cache = Array.isArray(parsed) ? parsed : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(items: CartItem[]) {
  cache = items;
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    // storage unavailable: cart works for this session only
  }
  listeners.forEach((l) => l());
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

export const useCart = (): CartItem[] =>
  useSyncExternalStore(subscribe, read, () => EMPTY);

export const addToCart = (item: CartItem) => {
  const items = read();
  if (items.some((i) => i.productId === item.productId)) return;
  write([...items, item]);
};

export const removeFromCart = (productId: string) =>
  write(read().filter((i) => i.productId !== productId));

export const clearCart = () => write([]);