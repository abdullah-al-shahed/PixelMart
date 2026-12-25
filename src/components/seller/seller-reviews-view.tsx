"use client";

import { useMemo, useState } from "react";
import { Star } from "lucide-react";
import { useApi } from "@/hooks/use-api";
import { formatDate } from "@/lib/format";
import { Button } from "@/components/ui/button";
import type { SellerReview } from "@/types/seller-stats";

const selectClass =
  "h-9 rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function SellerReviewsView() {
  const { data, error, reload } = useApi<{ data: SellerReview[] }>("/seller/reviews");
  const [product, setProduct] = useState("all");
  const [rating, setRating] = useState("all");

  const all = data?.data ?? [];

  const productNames = useMemo(
    () => Array.from(new Set(all.map((r) => r.productName))).sort(),
    [all],
  );

  const shown = useMemo(
    () =>
      all.filter(
        (r) =>
          (product === "all" || r.productName === product) &&
          (rating === "all" || r.rating === Number(rating)),
      ),
    [all, product, rating],
  );

  if (error) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <p className="text-destructive">{error}</p>
        <Button className="mt-4" onClick={reload}>Try again</Button>
      </div>
    );
  }
  if (!data) return <div className="h-48 animate-pulse rounded-xl bg-muted" />;

  if (all.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-card p-10 text-center">
        <h2 className="text-lg font-semibold">No reviews yet</h2>
        <p className="mt-1 text-muted-foreground">
          Buyer reviews on your products will show up here.
        </p>
      </div>
    );
  }

  const filtered = product !== "all" || rating !== "all";

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <select
          aria-label="Filter by product"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          className={selectClass}
        >
          <option value="all">All products</option>
          {productNames.map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>

        <select
          aria-label="Filter by rating"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className={selectClass}
        >
          <option value="all">All ratings</option>
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>{n} {n === 1 ? "star" : "stars"}</option>
          ))}
        </select>

        {filtered && (
          <Button
            variant="outline"
            onClick={() => {
              setProduct("all");
              setRating("all");
            }}
          >
            Clear filters
          </Button>
        )}

        <span className="ml-auto text-sm text-muted-foreground">
          {shown.length} of {all.length} reviews
        </span>
      </div>

      {shown.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
          No reviews match these filters.
        </div>
      ) : (
        <ul className="space-y-3">
          {shown.map((r) => (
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
      )}
    </div>
  );
}