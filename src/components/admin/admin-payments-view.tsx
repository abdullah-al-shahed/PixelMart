"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { useApi } from "@/hooks/use-api";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { formatDate, formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { PaymentBadge } from "@/components/buyer/payment-badge";
import { AdminPager } from "@/components/admin/admin-pager";
import type { PageMeta, PaymentInfo } from "@/types/admin";

const selectCls =
  "h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

interface PaymentsResponse {
  data: (PaymentInfo & { _id: string })[];
  pagination: PageMeta;
  statuses: string[];
}

export function AdminPaymentsView() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const q = useDebouncedValue(search);

  const params = new URLSearchParams({ page: String(page), limit: "10" });
  if (q) params.set("search", q);
  if (status) params.set("status", status);

  const { data, error, reload } = useApi<PaymentsResponse>(
    `/admin/payments?${params}`,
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
            placeholder="Search by transaction ID"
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
          aria-label="Filter by status"
        >
          <option value="">All statuses</option>
          {(data?.statuses ?? []).map((s) => (
            <option key={s} value={s} className="capitalize">
              {s}
            </option>
          ))}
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
          No payments found.
        </p>
      ) : (
        <>
          <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="border-b border-border bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-medium">Transaction ID</th>
                  <th className="px-4 py-3 font-medium">Order</th>
                  <th className="px-4 py-3 font-medium">Buyer</th>
                  <th className="px-4 py-3 font-medium">Amount</th>
                  <th className="px-4 py-3 font-medium">Gateway</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Validation Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {data.data.map((p) => (
                  <tr key={p._id}>
                    <td className="max-w-48 break-all px-4 py-3 font-mono text-xs">
                      {p.transactionId ?? "-"}
                    </td>
                    <td className="px-4 py-3">
                      {p.orderId
                        ? `#${String(p.orderId).slice(-8).toUpperCase()}`
                        : "-"}
                    </td>
                    <td className="px-4 py-3">{p.buyerEmail ?? "-"}</td>
                    <td className="px-4 py-3 font-semibold">
                      {p.amount !== undefined ? formatPrice(p.amount) : "-"}
                    </td>
                    <td className="px-4 py-3 capitalize">{p.gateway ?? "-"}</td>
                    <td className="px-4 py-3">
                      {p.status ? <PaymentBadge value={p.status} /> : "-"}
                    </td>
                    <td className="px-4 py-3">
                      {(p.validatedAt ?? p.paidAt ?? p.createdAt)
                        ? formatDate(
                            (p.validatedAt ??
                              p.paidAt ??
                              p.createdAt) as string,
                          )
                        : "-"}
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
