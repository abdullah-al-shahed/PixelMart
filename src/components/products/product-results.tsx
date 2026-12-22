import Link from "next/link";
import { SearchX } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { ProductCard } from "@/components/products/product-card";
import { Pagination } from "@/components/products/pagination";
import { SortSelect } from "@/components/products/sort-select";
import { publicGet } from "@/lib/public-api";
import { PAGE_SIZE } from "@/constants/explore";
import type { ProductListResponse } from "@/types/product";
import { exploreGrid } from "@/lib/grid";

export async function ProductResults({
  params,
}: {
  params: Record<string, string | undefined>;
}) {
  const { data, pagination } = await publicGet<ProductListResponse>(
    "/products",
    { ...params, limit: PAGE_SIZE },
  );

  const from =
    pagination.total === 0 ? 0 : (pagination.page - 1) * pagination.limit + 1;
  const to = Math.min(pagination.page * pagination.limit, pagination.total);

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {pagination.total === 0
            ? "No results"
            : `Showing ${from}-${to} of ${pagination.total} products`}
          {params.search && (
            <>
              {" "}
              for{" "}
              <span className="font-medium text-foreground">
                &ldquo;{params.search}&rdquo;
              </span>
            </>
          )}
        </p>
        <SortSelect />
      </div>

      {data.length === 0 ? (
        <div className="flex flex-col items-center rounded-xl border border-dashed border-border bg-card px-6 py-16 text-center">
          <span className="mb-4 flex size-14 items-center justify-center rounded-full bg-accent text-primary">
            <SearchX className="size-7" />
          </span>
          <h3 className="text-lg font-semibold">No products found</h3>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">
            Try a different keyword, or remove some filters to see more results.
          </p>
          <Link
            href="/products"
            className={buttonVariants({ className: "mt-5" })}
          >
            Reset search and filters
          </Link>
        </div>
      ) : (
        <div className={exploreGrid}>
          {data.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}

      <Pagination pagination={pagination} params={params} />
    </div>
  );
}
