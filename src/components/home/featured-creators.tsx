"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useApi } from "@/hooks/use-api";
import type { FeaturedSeller } from "@/types/seller";

type ApiBody = { data?: FeaturedSeller[] } | FeaturedSeller[] | null | undefined;

function toList(body: ApiBody): FeaturedSeller[] {
  if (Array.isArray(body)) return body;
  return body?.data ?? [];
}

export function FeaturedCreators() {
  const { data, error } = useApi("/sellers/featured");
  const sellers = toList(data as ApiBody);
  const loading = data == null && !error;

  if (!loading && sellers.length === 0) return null;

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold tracking-tight">Featured Creators</h2>
        <p className="mt-2 text-muted-foreground">
          Meet the sellers behind our most popular digital products.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-44 w-44 animate-pulse rounded-xl border bg-muted"
              />
            ))
          : sellers.map((s, i) => (
              <motion.div
                key={s.id}
                className="w-44 sm:w-48"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
              >
                <Link
                  href={`/sellers/${s.id}`}
                  className="flex h-full flex-col items-center gap-3 rounded-xl border bg-card p-5 text-center transition hover:border-primary hover:shadow-md"
                >
                  {s.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={s.image}
                      alt={s.displayName}
                      className="size-16 rounded-full border object-cover"
                    />
                  ) : (
                    <div className="flex size-16 items-center justify-center rounded-full bg-primary text-xl font-semibold text-primary-foreground">
                      {s.displayName.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate font-medium">{s.displayName}</p>
                    <p className="text-sm text-muted-foreground">
                      {s.productCount}{" "}
                      {s.productCount === 1 ? "product" : "products"}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
      </div>
    </section>
  );
}