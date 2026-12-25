"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { useApi } from "@/hooks/use-api";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { formatDate, formatPrice } from "@/lib/format";
import { linkOutlineSm } from "@/lib/button-styles";
import { Button } from "@/components/ui/button";
import { PaymentBadge } from "@/components/buyer/payment-badge";
import { AdminPager } from "@/components/admin/admin-pager";
import type { Paged } from "@/types/admin";
import type { Order } from "@/types/order";

const selectCls =
  "h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function AdminOrdersView() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const q = useDebouncedValue(search);

  const params = new URLSearchParams({ page: String(page), limit: "10" });
  if (q) params.set("search", q);
  if (status) params.set("status", status);

  const { data, error, reload } = useApi<Paged<Order>>(
    `/admin/orders?${params}`,
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <div className="relative min-w-56 flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Order ID, buyer name or email"
            className={`${selectCls} w-full pl-9`}
          />
        </div>
        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
          className={selectCls}
          aria-label="Filter by payment status"
        >
          <option value="">All payments</option>
          <option value="paid">Paid</option>
          <option value="pending">Pending</option>
          <option value="failed">Failed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {error ? (
        <div className="rounded-xl border border-border bg-card p-8 text-center">
          <p className="text-destructive">{error}</p>
          <Button className="mt-4" onClick={reload}>
            Try again
          </Button>
        </div>
      ) : !data ? (
        <div className="h-64 animate-pulse rounded-xl bg-muted" />
      ) : data.data.length === 0 ? (
        <p className="rounded-xl border border-border bg-card p-10 text-center text-muted-foreground">
          No orders found.
        </p>
      ) : (
        <>
          <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full min-w-[800px] text-left text-sm">
              <thead className="border-b border-border bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-medium">Order</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Buyer</th>
                  <th className="px-4 py-3 font-medium">Products</th>
                  <th className="px-4 py-3 font-medium">Total</th>
                  <th className="px-4 py-3 font-medium">Payment</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {data.data.map((o) => (
                  <tr key={o._id}>
                    <td className="px-4 py-3 font-medium">
                      #{o._id.slice(-8).toUpperCase()}
                    </td>
                    <td className="px-4 py-3">
                      {formatDate(o.paidAt ?? o.createdAt)}
                    </td>
                    <td className="px-4 py-3">
                      <p>{o.buyerName}</p>
                      <p className="text-xs text-muted-foreground">
                        {o.buyerEmail}
                      </p>
                    </td>
                    <td className="max-w-56 px-4 py-3">
                      <p className="line-clamp-1">{o.items[0]?.name ?? "-"}</p>
                      {o.items.length > 1 && (
                        <p className="text-xs text-muted-foreground">
                          +{o.items.length - 1} more
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3 font-semibold">
                      {formatPrice(o.total)}
                    </td>
                    <td className="px-4 py-3">
                      <PaymentBadge value={o.paymentStatus} />
                    </td>
                    <td className="px-4 py-3">
                      <PaymentBadge value={o.orderStatus} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/dashboard/admin/orders/${o._id}`}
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
          <AdminPager meta={data.pagination} onChange={setPage} />
        </>
      )}
    </div>
  );
}
