"use client";

import Image from "next/image";
import Link from "next/link";
import { useApi } from "@/hooks/use-api";
import { formatDate, formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { PaymentBadge } from "@/components/buyer/payment-badge";
import { DownloadButton } from "@/components/buyer/download-button";
import { OrderSummary } from "@/components/cart/order-summary";
import type { Order } from "@/types/order";
import { TransactionCard } from "@/components/orders/transaction-card";
import type { PaymentInfo } from "@/types/admin";

export function OrderDetailView({ id }: { id: string }) {
  const { data, error, reload } = useApi<{ data: Order }>(`/orders/${id}`);
  const payment = useApi<{ data: PaymentInfo | null }>(`/orders/${id}/payment`);

  if (error) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <p className="text-destructive">{error}</p>
        <Button className="mt-4" onClick={reload}>
          Try again
        </Button>
      </div>
    );
  }
  if (!data) return <div className="h-64 animate-pulse rounded-xl bg-muted" />;

  const order = data.data;
  const paid = order.paymentStatus === "paid";

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-card p-4 text-sm">
          <span className="font-semibold">
            Order #{order._id.slice(-8).toUpperCase()}
          </span>
          <PaymentBadge value={order.paymentStatus} />
          <PaymentBadge value={order.orderStatus} />
          <span className="text-muted-foreground">
            {formatDate(order.paidAt ?? order.createdAt)}
          </span>
        </div>

        <div className="divide-y divide-border rounded-xl border border-border bg-card">
          {order.items.map((item) => (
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
                <Link
                  href={`/products/${item.productId}`}
                  className="line-clamp-1 font-medium hover:text-primary"
                >
                  {item.name}
                </Link>
                <p className="text-sm text-muted-foreground">
                  by {item.sellerName} · {item.fileType}
                </p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className="font-semibold">
                  {formatPrice(item.finalPrice)}
                </span>
                {paid && (
                  <DownloadButton
                    orderId={order._id}
                    productId={item.productId}
                  />
                )}
              </div>
            </div>
          ))}
        </div>

        {!paid && (
          <p className="text-sm text-muted-foreground">
            Downloads unlock once the payment is confirmed.
          </p>
        )}
      </div>

      <div className="space-y-4">
        <OrderSummary
          count={order.items.length}
          totals={{
            subtotal: order.subtotal,
            discount: order.discount,
            total: order.total,
          }}
        />
        <TransactionCard payment={payment.data?.data ?? null} />
      </div>
    </div>
  );
}
