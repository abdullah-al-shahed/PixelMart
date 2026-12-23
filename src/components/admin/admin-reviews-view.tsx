"use client";

import { useState } from "react";
import { Search, Star } from "lucide-react";
import { toast } from "sonner";
import { api, ApiClientError } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { useApi } from "@/hooks/use-api";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { Button } from "@/components/ui/button";
import { PaymentBadge } from "@/components/buyer/payment-badge";
import { AdminPager } from "@/components/admin/admin-pager";
import type { AdminReview, Paged } from "@/types/admin";

const selectCls =
  "h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function AdminReviewsView() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const q = useDebouncedValue(search);

  const [target, setTarget] = useState<AdminReview | null>(null);
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);

  const params = new URLSearchParams({ page: String(page), limit: "10" });
  if (q) params.set("search", q);
  if (status) params.set("status", status);

  const { data, error, reload } = useApi<Paged<AdminReview>>(`/admin/reviews?${params}`);

  const closeModal = () => {
    setTarget(null);
    setReason("");
  };

  const handleRemove = async () => {
    if (!target) return;
    if (reason.trim().length < 5) return toast.error("Please write a reason (at least 5 characters)");
    setBusy(true);
    try {
      await api(`/admin/reviews/${target._id}/remove`, {
        method: "PATCH",
        body: { reason: reason.trim() },
      });
      toast.success("Review removed");
      closeModal();
      reload();
    } catch (err) {
      toast.error(err instanceof ApiClientError ? err.message : "Could not remove");
    } finally {
      setBusy(false);
    }
  };

  const handleRestore = async (r: AdminReview) => {
    try {
      await api(`/admin/reviews/${r._id}/restore`, { method: "PATCH" });
      toast.success("Review restored");
      reload();
    } catch (err) {
      toast.error(err instanceof ApiClientError ? err.message : "Could not restore");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <div className="relative min-w-56 flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search comment or buyer"
            className={`${selectCls} w-full pl-9`}
          />
        </div>
        <select
          value={status}
          onChange={(e) => { setStatus(e.target.value); setPage(1); }}
          className={selectCls}
          aria-label="Filter by status"
        >
          <option value="">All reviews</option>
          <option value="visible">Visible</option>
          <option value="removed">Removed</option>
        </select>
      </div>

      {error ? (
        <div className="rounded-xl border border-border bg-card p-8 text-center">
          <p className="text-destructive">{error}</p>
          <Button className="mt-4" onClick={reload}>Try again</Button>
        </div>
      ) : !data ? (
        <div className="h-64 animate-pulse rounded-xl bg-muted" />
      ) : data.data.length === 0 ? (
        <p className="rounded-xl border border-border bg-card p-10 text-center text-muted-foreground">
          No reviews found.
        </p>
      ) : (
        <>
          <ul className="space-y-3">
            {data.data.map((r) => (
              <li key={r._id} className="rounded-xl border border-border bg-card p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="line-clamp-1 font-medium">{r.productName}</p>
                    <p className="text-xs text-muted-foreground">
                      {r.buyerName} · {formatDate(r.createdAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-sm font-semibold">
                      <Star className="size-4 fill-chart-4 text-chart-4" />
                      {r.rating}
                    </span>
                    <PaymentBadge value={r.status === "removed" ? "cancelled" : "paid"} />
                    {r.status === "visible" ? (
                      <Button size="sm" variant="outline" onClick={() => setTarget(r)}>
                        Remove
                      </Button>
                    ) : (
                      <Button size="sm" variant="outline" onClick={() => handleRestore(r)}>
                        Restore
                      </Button>
                    )}
                  </div>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{r.comment}</p>
                {r.status === "removed" && r.removedReason && (
                  <p className="mt-2 text-xs text-destructive">
                    Removed: {r.removedReason}
                  </p>
                )}
              </li>
            ))}
          </ul>
          <AdminPager meta={data.pagination} onChange={setPage} />
        </>
      )}

      {target && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="remove-review-title"
        >
          <div className="w-full max-w-md space-y-4 rounded-xl border border-border bg-card p-6 shadow-lg">
            <h2 id="remove-review-title" className="text-lg font-semibold">
              Remove this review
            </h2>
            <p className="line-clamp-3 text-sm text-muted-foreground">{target.comment}</p>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={3}
              maxLength={300}
              placeholder="Reason (required, shown only to admins)"
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={closeModal} isDisabled={busy}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={handleRemove} isDisabled={busy}>
                {busy ? "Removing..." : "Remove review"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}