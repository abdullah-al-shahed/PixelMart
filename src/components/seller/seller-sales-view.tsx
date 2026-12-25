"use client";

import { useApi } from "@/hooks/use-api";
import { formatDate, formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import type { SaleRow } from "@/types/seller-stats";

export function SellerSalesView() {
  const { data, error, reload } = useApi<{ data: SaleRow[] }>("/seller/sales");

  if (error) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <p className="text-destructive">{error}</p>
        <Button className="mt-4" onClick={reload}>Try again</Button>
      </div>
    );
  }
  if (!data) return <div className="h-64 animate-pulse rounded-xl bg-muted" />;

  if (data.data.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-card p-10 text-center">
        <h2 className="text-lg font-semibold">No sales yet</h2>
        <p className="mt-1 text-muted-foreground">
          Sales appear here once a buyer completes a payment.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card">
      <table className="w-full min-w-[820px] text-left text-sm">
        <thead className="border-b border-border bg-muted/50 text-muted-foreground">
          <tr>
            <th className="px-4 py-3 font-medium">Date</th>
            <th className="px-4 py-3 font-medium">Order ID</th>
            <th className="px-4 py-3 font-medium">Product</th>
            <th className="px-4 py-3 font-medium">Buyer</th>
            <th className="px-4 py-3 text-right font-medium">Qty</th>
            <th className="px-4 py-3 text-right font-medium">Gross</th>
            <th className="px-4 py-3 text-right font-medium">Commission</th>
            <th className="px-4 py-3 text-right font-medium">Net</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {data.data.map((s) => (
            <tr key={`${s.orderId}-${s.productId}`}>
              <td className="px-4 py-3">{formatDate(s.paidAt)}</td>
              <td className="px-4 py-3 font-mono text-xs">
                #{String(s.orderId).slice(-8).toUpperCase()}
              </td>
              <td className="max-w-56 px-4 py-3"><span className="line-clamp-1">{s.name}</span></td>
              <td className="px-4 py-3">{s.buyerName}</td>
              <td className="px-4 py-3 text-right">{s.quantity ?? 1}</td>
              <td className="px-4 py-3 text-right">{formatPrice(s.amount)}</td>
              <td className="px-4 py-3 text-right text-muted-foreground">-{formatPrice(s.commission)}</td>
              <td className="px-4 py-3 text-right font-semibold">{formatPrice(s.net)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}