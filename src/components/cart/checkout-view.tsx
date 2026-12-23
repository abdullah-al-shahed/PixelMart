"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, Lock } from "lucide-react";
import { toast } from "sonner";
import { api, ApiClientError } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { removeFromCart, useCart, type CartItem } from "@/lib/cart";
import { computeTotals } from "@/lib/cart-totals";
import { formatPrice } from "@/lib/format";
import { linkPrimary } from "@/lib/button-styles";
import { useHydrated } from "@/hooks/use-hydrated";
import { Button } from "@/components/ui/button";
import { OrderSummary } from "@/components/cart/order-summary";
import type { Product } from "@/types/product";

interface Synced {
  key: string;
  items: CartItem[];
  missing: CartItem[];
}

export function CheckoutView() {
  const cart = useCart();
  const hydrated = useHydrated();
  const { data: session } = authClient.useSession();
  const role = (session?.user?.role as string | undefined) ?? "buyer";

  const [synced, setSynced] = useState<Synced | null>(null);
  const [paying, setPaying] = useState(false);

  const key = cart.map((i) => i.productId).sort().join(",");

  useEffect(() => {
    if (!hydrated || !key) return;
    let cancelled = false;

    Promise.allSettled(
      cart.map((i) =>
        api<{ data: Product }>(`/products/${i.productId}`, { auth: false })
      )
    ).then((results) => {
      if (cancelled) return;
      const items: CartItem[] = [];
      const missing: CartItem[] = [];
      results.forEach((r, idx) => {
        const original = cart[idx];
        if (!original) return;
        if (r.status === "fulfilled") {
          const p = r.value.data;
          items.push({
            ...original,
            name: p.name,
            thumbnail: p.thumbnail,
            price: p.price,
            finalPrice: p.finalPrice,
            sellerName: p.sellerName,
          });
        } else {
          missing.push(original);
        }
      });
      setSynced({ key, items, missing });
    });

    return () => {
      cancelled = true;
    };
  }, [hydrated, key, cart]);

  const handlePay = async () => {
    if (!synced || synced.items.length === 0) return;
    setPaying(true);
    try {
      const res = await api<{ data: { url: string } }>("/checkout/session", {
        method: "POST",
        body: { productIds: synced.items.map((i) => i.productId) },
      });
      window.location.assign(res.data.url);
    } catch (err) {
      toast.error(
        err instanceof ApiClientError ? err.message : "Could not start the payment"
      );
      setPaying(false);
    }
  };

  if (!hydrated) {
    return <div className="mx-auto h-72 max-w-5xl animate-pulse rounded-xl bg-muted" />;
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-md py-16 text-center">
        <h2 className="text-xl font-semibold">Nothing to check out</h2>
        <p className="mt-1 text-muted-foreground">Your cart is empty.</p>
        <Link href="/products" className={`${linkPrimary} mt-6`}>
          Explore Products
        </Link>
      </div>
    );
  }

  const ready = synced?.key === key;
  if (!ready) {
    return <div className="mx-auto h-72 max-w-5xl animate-pulse rounded-xl bg-muted" />;
  }

  const totals = computeTotals(synced.items);
  const blocked = synced.missing.length > 0 || synced.items.length === 0;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <div className="space-y-4">
        {synced.missing.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm">
            <div className="flex gap-3">
              <AlertTriangle className="mt-0.5 size-5 shrink-0 text-destructive" />
              <div>
                <p className="font-medium">Some items are no longer available</p>
                <p className="text-muted-foreground">
                  {synced.missing.map((m) => m.name).join(", ")}
                </p>
              </div>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => synced.missing.forEach((m) => removeFromCart(m.productId))}
            >
              Remove unavailable items
            </Button>
          </div>
        )}

        <div className="divide-y divide-border rounded-xl border border-border bg-card">
          {synced.items.map((item) => (
            <div key={item.productId} className="flex items-center gap-4 p-4">
              <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-muted">
                <Image
                  src={item.thumbnail}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="line-clamp-1 font-medium">{item.name}</p>
                <p className="text-sm text-muted-foreground">by {item.sellerName}</p>
              </div>
              <span className="font-semibold">{formatPrice(item.finalPrice)}</span>
            </div>
          ))}
        </div>

        <Link href="/cart" className="inline-block text-sm text-primary hover:underline">
          Edit cart
        </Link>
      </div>

      <OrderSummary count={synced.items.length} totals={totals}>
        {role !== "buyer" && (
          <p className="text-sm text-destructive">
            Only buyer accounts can place orders.
          </p>
        )}
        <Button
          size="lg"
          className="w-full"
          isDisabled={paying || blocked || role !== "buyer"}
          onClick={handlePay}
        >
          <Lock className="size-4" />
          {paying ? "Redirecting to Stripe..." : "Pay with Stripe"}
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          Secure payment powered by Stripe. We never see your card details.
        </p>
      </OrderSummary>
    </div>
  );
}