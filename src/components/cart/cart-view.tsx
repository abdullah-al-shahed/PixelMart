"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Trash2 } from "lucide-react";
import { removeFromCart, clearCart, useCart } from "@/lib/cart";
import { computeTotals } from "@/lib/cart-totals";
import { formatPrice } from "@/lib/format";
import { linkPrimary } from "@/lib/button-styles";
import { useHydrated } from "@/hooks/use-hydrated";
import { Button } from "@/components/ui/button";
import { OrderSummary } from "@/components/cart/order-summary";

export function CartView() {
  const items = useCart();
  const hydrated = useHydrated();
  const totals = computeTotals(items);

  if (!hydrated) {
    return <div className="mx-auto h-72 max-w-5xl animate-pulse rounded-xl bg-muted" />;
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center py-16 text-center">
        <span className="mb-4 flex size-16 items-center justify-center rounded-full bg-accent text-primary">
          <ShoppingBag className="size-8" />
        </span>
        <h2 className="text-xl font-semibold">Your cart is empty</h2>
        <p className="mt-1 text-muted-foreground">
          Find something great to download.
        </p>
        <Link href="/products" className={`${linkPrimary} mt-6`}>
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {items.length} item{items.length === 1 ? "" : "s"} in your cart
          </p>
          <Button variant="ghost" size="sm" onClick={clearCart}>
            Clear cart
          </Button>
        </div>

        {items.map((item) => {
          const hasDiscount = item.finalPrice < item.price;
          return (
            <div
              key={item.productId}
              className="flex gap-4 rounded-xl border border-border bg-card p-4"
            >
              <Link
                href={`/products/${item.productId}`}
                className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-muted sm:size-24"
              >
                <Image
                  src={item.thumbnail}
                  alt={item.name}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div>
                  <Link
                    href={`/products/${item.productId}`}
                    className="line-clamp-1 font-semibold hover:text-primary"
                  >
                    {item.name}
                  </Link>
                  <p className="text-sm text-muted-foreground">
                    by {item.sellerName} · {item.fileType}
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="font-bold">{formatPrice(item.finalPrice)}</span>
                    {hasDiscount && (
                      <span className="text-sm text-muted-foreground line-through">
                        {formatPrice(item.price)}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.productId)}
                    aria-label={`Remove ${item.name}`}
                    className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <OrderSummary count={items.length} totals={totals}>
        <Link href="/checkout" className={`${linkPrimary} w-full`}>
          Proceed to Checkout
        </Link>
      </OrderSummary>
    </div>
  );
}