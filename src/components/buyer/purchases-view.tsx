"use client";

import Link from "next/link";
import { useApi } from "@/hooks/use-api";
import { formatDate, formatPrice } from "@/lib/format";
import { linkPrimary, linkOutlineSm } from "@/lib/button-styles";
import { Button } from "@/components/ui/button";
import { PaymentBadge } from "@/components/buyer/payment-badge";
import type { Order } from "@/types/order";

const shortId = (id: string) => `#${id.slice(-8).toUpperCase()}`;

export function PurchasesView() {
  const { data, error, reload } = useApi<{ data: Order[] }>("/orders/mine");

  if (error) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <p className="text-destructive">{error}</p>
        <Button className="mt-4" onClick={reload}>Try again</Button>
      </div>
    );
  }

  if (!data) {
    return <div className="h-64 animate-pulse rounded-xl bg-muted" />;
  }

  const orders = data.data;

  if (orders.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-card p-10 text-center">
        <h2 className="text-lg font-semibold">No purchases yet</h2>
        <p className="mt-1 text-muted-foreground">
          Your orders will appear here after your first purchase.
        </p>
        <Link href="/products" className={`${linkPrimary} mt-5`}>
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <>
      {/* Desktop table */}
      <div className="hidden overflow-x-auto rounded-xl border border-border bg-card md:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-muted/50 text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Order</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Products</th>
              <th className="px-4 py-3 font-medium">Total</th>
              <th className="px-4 py-3 font-medium">Payment</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {orders.map((o) => (
              <tr key={o._id}>
                <td className="px-4 py-3 font-medium">{shortId(o._id)}</td>
                <td className="px-4 py-3">{formatDate(o.paidAt ?? o.createdAt)}</td>
                <td className="max-w-64 px-4 py-3">
                  <span className="line-clamp-1">
                    {o.items.map((i) => i.name).join(", ")}
                  </span>
                </td>
                <td className="px-4 py-3 font-semibold">{formatPrice(o.total)}</td>
                <td className="px-4 py-3"><PaymentBadge value={o.paymentStatus} /></td>
                <td className="px-4 py-3"><PaymentBadge value={o.orderStatus} /></td>
                <td className="px-4 py-3 text-right">
                  <Link
                    href={`/dashboard/buyer/purchases/${o._id}`}
                    className={linkOutlineSm}
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="space-y-3 md:hidden">
        {orders.map((o) => (
          <Link
            key={o._id}
            href={`/dashboard/buyer/purchases/${o._id}`}
            className="block space-y-2 rounded-xl border border-border bg-card p-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold">{shortId(o._id)}</span>
              <span className="font-semibold">{formatPrice(o.total)}</span>
            </div>
            <p className="line-clamp-1 text-sm text-muted-foreground">
              {o.items.map((i) => i.name).join(", ")}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">
                {formatDate(o.paidAt ?? o.createdAt)}
              </span>
              <div className="flex gap-2">
                <PaymentBadge value={o.paymentStatus} />
                <PaymentBadge value={o.orderStatus} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}