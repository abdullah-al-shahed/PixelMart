"use client";

import Image from "next/image";
import { useApi } from "@/hooks/use-api";
import { formatDate, formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { PaymentBadge } from "@/components/buyer/payment-badge";
import { OrderSummary } from "@/components/cart/order-summary";
import { TransactionCard } from "@/components/orders/transaction-card";
import type { PaymentInfo } from "@/types/admin";
import type { Order } from "@/types/order";

export function AdminOrderDetailView({ id }: { id: string }) {
  const { data, error, reload } = useApi<{
    data: { order: Order; payment: PaymentInfo | null };
  }>(`/admin/orders/${id}`);

  if (error) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <p className="text-destructive">{error}</p>
        <Button className="mt-4" onClick={reload}>Try again</Button>
      </div>
    );
  }
  if (!data) return <div className="h-64 animate-pulse rounded-xl bg-muted" />;

  const { order, payment } = data.data;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <div className="space-y-4">
        <div className="space-y-2 rounded-xl border border-border bg-card p-4 text-sm">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-semibold">Order #{order._id.slice(-8).toUpperCase()}</span>
            <PaymentBadge value={order.paymentStatus} />
            <PaymentBadge value={order.orderStatus} />
          </div>
          <p className="text-muted-foreground">
            {order.buyerName} · {order.buyerEmail} · {formatDate(order.createdAt)}
          </p>
        </div>

        <div className="divide-y divide-border rounded-xl border border-border bg-card">
          {order.items.map((item) => (
            <div key={item.productId} className="flex items-center gap-4 p-4">
              <div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-muted">
                <Image src={item.thumbnail} alt="" fill sizes="56px" className="object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="line-clamp-1 font-medium">{item.name}</p>
                <p className="text-sm text-muted-foreground">
                  Seller: {item.sellerName} · fee {formatPrice(item.commission)}
                </p>
              </div>
              <span className="font-semibold">{formatPrice(item.finalPrice)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <OrderSummary
          count={order.items.length}
          totals={{ subtotal: order.subtotal, discount: order.discount, total: order.total }}
        />
        <TransactionCard payment={payment} />
      </div>
    </div>
  );
}