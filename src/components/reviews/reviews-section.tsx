"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { api, ApiClientError } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { formatDate } from "@/lib/format";
import { useApi } from "@/hooks/use-api";
import { Button } from "@/components/ui/button";
import { StarInput } from "@/components/reviews/star-input";
import type { Review, ReviewStatus } from "@/types/review";

function Stars({ value }: { value: number }) {
  return (
    <span className="flex gap-0.5" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`size-4 ${
            n <= value ? "fill-chart-4 text-chart-4" : "text-muted-foreground/40"
          }`}
        />
      ))}
    </span>
  );
}

export function ReviewsSection({ productId }: { productId: string }) {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const role = session?.user?.role as string | undefined;
  const isBuyer = role === "buyer";

  const [reviews, setReviews] = useState<Review[] | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const status = useApi<{ data: ReviewStatus }>(
    isBuyer ? `/reviews/status/${productId}` : null
  );
  const my = status.data?.data;

  const [editing, setEditing] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    api<{ data: Review[] }>(`/reviews/product/${productId}`, { auth: false })
      .then((res) => {
        if (!cancelled) setReviews(res.data);
      })
      .catch(() => {
        if (!cancelled) setReviews([]);
      });
    return () => {
      cancelled = true;
    };
  }, [productId, reloadKey]);

  const refreshAll = () => {
    setReloadKey((k) => k + 1);
    status.reload();
    router.refresh(); // product-এর avgRating নতুন করে আনে
  };

  const startEdit = () => {
    if (!my?.myReview) return;
    setRating(my.myReview.rating);
    setComment(my.myReview.comment);
    setEditing(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating < 1) return toast.error("Please select a rating");
    setSaving(true);
    try {
      if (editing && my?.myReview) {
        await api(`/reviews/${my.myReview._id}`, {
          method: "PATCH",
          body: { rating, comment },
        });
        toast.success("Review updated");
      } else {
        await api("/reviews", {
          method: "POST",
          body: { productId, rating, comment },
        });
        toast.success("Thanks for your review");
      }
      setEditing(false);
      setRating(0);
      setComment("");
      refreshAll();
    } catch (err) {
      toast.error(err instanceof ApiClientError ? err.message : "Could not save");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!my?.myReview || !window.confirm("Delete your review?")) return;
    try {
      await api(`/reviews/${my.myReview._id}`, { method: "DELETE" });
      toast.success("Review deleted");
      refreshAll();
    } catch (err) {
      toast.error(err instanceof ApiClientError ? err.message : "Could not delete");
    }
  };

  const showForm = editing || my?.canReview;

  return (
    <section className="space-y-6">
      <h2 className="text-xl font-semibold">Reviews</h2>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="space-y-3 rounded-xl border border-border bg-card p-5"
        >
          <p className="font-medium">{editing ? "Edit your review" : "Write a review"}</p>
          <StarInput value={rating} onChange={setRating} />
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={3}
            maxLength={1000}
            required
            placeholder="Share your experience with this product"
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <div className="flex gap-2">
            <Button type="submit" isDisabled={saving}>
              {saving ? "Saving..." : editing ? "Save changes" : "Submit review"}
            </Button>
            {editing && (
              <Button type="button" variant="ghost" onClick={() => setEditing(false)}>
                Cancel
              </Button>
            )}
          </div>
        </form>
      )}

      {!session && (
        <p className="text-sm text-muted-foreground">
          <Link href="/login" className="text-primary hover:underline">
            Log in
          </Link>{" "}
          as a buyer to review products you have purchased.
        </p>
      )}
      {isBuyer && my && !my.canReview && !my.myReview && (
        <p className="text-sm text-muted-foreground">
          Only buyers who purchased this product can leave a review.
        </p>
      )}

      {reviews === null ? (
        <div className="h-24 animate-pulse rounded-xl bg-muted" />
      ) : reviews.length === 0 ? (
        <p className="text-muted-foreground">No reviews yet.</p>
      ) : (
        <ul className="space-y-4">
          {reviews.map((r) => {
            const mine = my?.myReview?._id === r._id;
            return (
              <li key={r._id} className="rounded-xl border border-border bg-card p-4">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-full bg-accent font-semibold text-primary">
                    {r.buyerName.charAt(0).toUpperCase()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{r.buyerName}</p>
                    <div className="flex items-center gap-2">
                      <Stars value={r.rating} />
                      <span className="text-xs text-muted-foreground">
                        {formatDate(r.createdAt)}
                      </span>
                    </div>
                  </div>
                  {mine && !editing && (
                    <div className="flex gap-1">
                      <Button size="sm" variant="ghost" onClick={startEdit}>
                        Edit
                      </Button>
                      <Button size="sm" variant="ghost" onClick={handleDelete}>
                        Delete
                      </Button>
                    </div>
                  )}
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{r.comment}</p>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}