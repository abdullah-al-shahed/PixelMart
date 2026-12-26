"use client";

import Link from "next/link";
import { useApi } from "@/hooks/use-api";
import { formatDate } from "@/lib/format";
import { ProductCard } from "@/components/products/product-card";
import type { SellerPublicProfile } from "@/types/seller";

export function SellerProfileView({ id }: { id: string }) {
  const { data, error } = useApi<{ data: SellerPublicProfile }>(
    `/sellers/${id}`,
  );

  if (error) {
    return (
      <div className="rounded-xl border border-border bg-card p-10 text-center">
        <p className="font-medium">Seller not found</p>
        <p className="mt-1 text-sm text-muted-foreground">
          This seller does not exist or is no longer available.
        </p>
        <Link
          href="/products"
          className="mt-4 inline-block text-sm text-primary hover:underline"
        >
          Browse products
        </Link>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="space-y-6">
        <div className="h-40 animate-pulse rounded-xl bg-muted" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-72 animate-pulse rounded-xl bg-muted" />
          ))}
        </div>
      </div>
    );
  }

  const seller = data.data;

  return (
    <div className="space-y-10">
      <section className="flex flex-col items-center gap-5 rounded-xl border border-border bg-card p-8 text-center sm:flex-row sm:text-left">
        {seller.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={seller.image}
            alt={seller.displayName}
            className="size-24 rounded-full border object-cover"
          />
        ) : (
          <div className="flex size-24 items-center justify-center rounded-full bg-primary text-3xl font-semibold text-primary-foreground">
            {seller.displayName.charAt(0).toUpperCase()}
          </div>
        )}

        <div className="min-w-0 flex-1 space-y-2">
          <h1 className="text-2xl font-bold tracking-tight">
            {seller.displayName}
          </h1>
          {seller.bio && (
            <p className="max-w-2xl text-sm text-muted-foreground">
              {seller.bio}
            </p>
          )}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm text-muted-foreground sm:justify-start">
            <span>
              <strong className="text-foreground">{seller.productCount}</strong>{" "}
              {seller.productCount === 1 ? "product" : "products"}
            </span>
            <span>
              <strong className="text-foreground">{seller.totalSales}</strong>{" "}
              sales
            </span>
            {seller.joinedAt && <span>Joined {formatDate(seller.joinedAt)}</span>}
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">
          Products by {seller.displayName}
        </h2>
        {seller.products.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No approved products yet.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {seller.products.map((p) => (
              <ProductCard key={String(p._id)} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}