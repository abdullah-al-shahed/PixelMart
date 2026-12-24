"use client";

import Link from "next/link";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { api, ApiClientError } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { useApi } from "@/hooks/use-api";
import { Button } from "@/components/ui/button";
import type { MyReview } from "@/types/buyer";

export function MyReviewsView() {
  const { data, error, reload } = useApi<{ data: MyReview[] }>("/buyer/reviews");

  const handleDelete = async (r: MyReview) => {
    if (!window.confirm("Delete this review?")) return;
    try {
      await api(`/reviews/${r._id}`, { method: "DELETE" });
      toast.success("Review deleted");
      reload();
    } catch (err) {
      toast.error(err instanceof ApiClientError ? err.message : "Could not delete");
    }
  };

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
          After a purchase, you can review the product from its page.
        </p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {data.data.map((r) => (
        <li key={r._id} className="rounded-xl border border-border bg-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Link
              href={`/products/${r.productId}`}
              className="line-clamp-1 font-medium hover:text-primary"
            >
              {r.productName}
            </Link>
            <span className="flex items-center gap-1 text-sm font-semibold">
              <Star className="size-4 fill-chart-4 text-chart-4" />
              {r.rating}
            </span>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">{r.comment}</p>
          {r.status === "removed" && (
            <p className="mt-2 text-xs text-destructive">
              This review was removed by an admin and is not public.
            </p>
          )}
          <div className="mt-3 flex items-center justify-between">
            <span className="text-xs text-muted-foreground">{formatDate(r.createdAt)}</span>
            <div className="flex gap-1">
              {r.status === "visible" && (
                <Link
                  href={`/products/${r.productId}`}
                  className="rounded-md px-3 py-1.5 text-sm text-primary hover:bg-accent"
                >
                  Edit on product page
                </Link>
              )}
              <Button size="sm" variant="ghost" onClick={() => handleDelete(r)}>
                Delete
              </Button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}