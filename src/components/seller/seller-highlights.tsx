"use client";

import Link from "next/link";
import { Star } from "lucide-react";
import { useApi } from "@/hooks/use-api";
import { formatPrice } from "@/lib/format";
import type { SellerHighlights as Data } from "@/types/seller-stats";

export function SellerHighlights() {
  const { data, error } = useApi<{ data: Data }>("/seller/highlights");

  if (error) return <p className="text-sm text-destructive">{error}</p>;
  if (!data) {
    return (
      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <div className="h-48 animate-pulse rounded-xl bg-muted" />
        <div className="h-48 animate-pulse rounded-xl bg-muted" />
      </div>
    );
  }

  const { avgRating, reviewCount, bestSelling } = data.data;

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <div className="rounded-xl border border-border bg-card p-5">
        <h2 className="font-semibold">Average rating</h2>
        <div className="mt-4 flex items-center gap-3">
          <Star className="size-9 fill-primary text-primary" />
          <span className="text-4xl font-bold">
            {reviewCount ? avgRating.toFixed(1) : "-"}
          </span>
          <span className="text-sm text-muted-foreground">/ 5</span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          Based on {reviewCount} {reviewCount === 1 ? "review" : "reviews"}
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-5">
        <h2 className="mb-3 font-semibold">Best-selling products</h2>
        {bestSelling.length === 0 ? (
          <p className="text-sm text-muted-foreground">No sales yet.</p>
        ) : (
          <ol className="divide-y divide-border">
            {bestSelling.map((p, i) => (
              <li key={p.id} className="flex items-center gap-3 py-3">
                <span className="w-5 text-sm font-semibold text-muted-foreground">
                  {i + 1}
                </span>
                {p.thumbnail ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.thumbnail} alt="" className="size-10 rounded-md object-cover" />
                ) : (
                  <div className="size-10 rounded-md bg-muted" />
                )}
                <Link
                  href={`/products/${p.id}`}
                  className="min-w-0 flex-1 truncate font-medium hover:text-primary"
                >
                  {p.name}
                </Link>
                <span className="text-sm text-muted-foreground">
                  {p.totalSales} sold · {formatPrice(p.price)}
                </span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}