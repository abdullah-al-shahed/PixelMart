"use client";

import { Star } from "lucide-react";
import { useApi } from "@/hooks/use-api";
import { formatDate } from "@/lib/format";
import { Button } from "@/components/ui/button";
import type { SellerReview } from "@/types/seller-stats";

export function SellerReviewsView() {
  const { data, error, reload } = useApi<{ data: SellerReview[] }>("/seller/reviews");

  if (error) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <p className="text-destructive">{error}</p>
        <Button className="mt-4" onClick={reload}>Try again</Button>
      </div>
    );
  }
  if (!data) return <div className="h-48 animate-pulse rounded-xl bg-muted" />;

  if (data.data.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-card p-10 text-center">
        <h2 className="text-lg font-semibold">No reviews yet</h2>
        <p className="mt-1 text-muted-foreground">
          Buyer reviews on your products will show up here.
        </p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {data.data.map((r) => (
        <li key={r._id} className="rounded-xl border border-border bg-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="line-clamp-1 font-medium">{r.productName}</p>
            <span className="flex items-center gap-1 text-sm font-semibold">
              <Star className="size-4 fill-chart-4 text-chart-4" />
              {r.rating}
            </span>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">{r.comment}</p>
          <p className="mt-2 text-xs text-muted-foreground">
            {r.buyerName} · {formatDate(r.createdAt)}
          </p>
        </li>
      ))}
    </ul>
  );
}