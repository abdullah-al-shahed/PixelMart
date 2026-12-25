"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Star } from "lucide-react";
import { useApi } from "@/hooks/use-api";
import type { LatestReview } from "@/types/latest-review";

type ApiBody = { data?: LatestReview[] } | LatestReview[] | null | undefined;

function toList(body: ApiBody): LatestReview[] {
  if (Array.isArray(body)) return body;
  return body?.data ?? [];
}

function Stars({ value }: { value: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={
            i < Math.round(value)
              ? "size-4 fill-primary text-primary"
              : "size-4 text-muted-foreground/40"
          }
        />
      ))}
    </div>
  );
}

export function CustomerReviews() {
  const { data, error } = useApi("/reviews/latest");
  const reviews = toList(data as ApiBody);
  const loading = data == null && !error;

  if (!loading && reviews.length === 0) return null;

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold tracking-tight">Customer Reviews</h2>
        <p className="mt-2 text-muted-foreground">
          Honest feedback from buyers who purchased and downloaded.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-48 w-full animate-pulse rounded-xl border bg-muted sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]"
              />
            ))
          : reviews.map((r, i) => (
              <motion.figure
                key={r.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="flex w-full flex-col justify-between gap-4 rounded-xl border bg-card p-5 sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]"
              >
                <div className="space-y-3">
                  <Stars value={r.rating} />
                  <blockquote className="line-clamp-5 text-sm text-muted-foreground">
                    {r.comment}
                  </blockquote>
                </div>

                <figcaption className="space-y-3">
                  <div className="flex items-center gap-3">
                    {r.reviewerImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={r.reviewerImage}
                        alt={r.reviewerName}
                        className="size-9 rounded-full border object-cover"
                      />
                    ) : (
                      <div className="flex size-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                        {r.reviewerName.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <span className="truncate text-sm font-medium">
                      {r.reviewerName}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    on{" "}
                    <Link
                      href={`/products/${r.productId}`}
                      className="font-medium text-foreground hover:text-primary"
                    >
                      {r.productTitle}
                    </Link>
                  </p>
                </figcaption>
              </motion.figure>
            ))}
      </div>
    </section>
  );
}