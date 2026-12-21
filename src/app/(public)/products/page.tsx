import { Suspense } from "react";
import type { Metadata } from "next";
import { ExploreSearch } from "@/components/products/explore-search";
import { ExploreFilters } from "@/components/products/explore-filters";
import { ProductResults } from "@/components/products/product-results";
import { ProductGridSkeleton } from "@/components/products/product-grid-skeleton";
import { publicGet } from "@/lib/public-api";
import { FILTER_KEYS } from "@/constants/explore";
import type { Category } from "@/types/product";

export const metadata: Metadata = {
  title: "Explore Products | PixelMart",
  description:
    "Browse website templates, UI kits, source code, graphics and more from independent creators.",
};

type RawParams = Record<string, string | string[] | undefined>;

const first = (v: string | string[] | undefined) =>
  Array.isArray(v) ? v[0] : v;

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<RawParams>;
}) {
  const raw = await searchParams;

  const params: Record<string, string | undefined> = {};
  [...FILTER_KEYS, "sort", "page"].forEach((key) => {
    const value = first(raw[key]);
    if (value) params[key] = value;
  });

  const { data: categories } = await publicGet<{ data: Category[] }>(
    "/categories"
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8 space-y-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Explore Products</h1>
          <p className="mt-1 text-muted-foreground">
            Discover premium digital assets from independent creators.
          </p>
        </div>
        <ExploreSearch />
      </div>

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <ExploreFilters categories={categories} />
        <Suspense key={JSON.stringify(params)} fallback={<ProductGridSkeleton />}>
          <ProductResults params={params} />
        </Suspense>
      </div>
    </div>
  );
}