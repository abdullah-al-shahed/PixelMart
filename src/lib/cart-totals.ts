import type { CartItem } from "@/lib/cart";

const cents = (n: number) => Math.round(n * 100);

export function computeTotals(
  items: Pick<CartItem, "price" | "finalPrice">[]
) {
  const subtotal = items.reduce((sum, i) => sum + cents(i.price), 0);
  const total = items.reduce((sum, i) => sum + cents(i.finalPrice), 0);
  return {
    subtotal: subtotal / 100,
    discount: (subtotal - total) / 100,
    total: total / 100,
  };
}