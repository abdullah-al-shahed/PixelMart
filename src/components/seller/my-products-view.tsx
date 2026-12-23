"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PackageOpen, Plus } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useApi } from "@/hooks/use-api";
import { formatDate, formatPrice } from "@/lib/format";
import { linkOutlineSm, linkPrimarySm } from "@/lib/button-styles";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { RatingStars } from "@/components/shared/rating-stars";
import { StatusBadge } from "@/components/shared/status-badge";
import type { Pagination } from "@/types/product";
import type { SellerProduct } from "@/types/seller";

interface ListResponse {
  data: SellerProduct[];
  counts: Record<string, number>;
  pagination: Pagination;
}

const TABS = [
  { value: "", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
  { value: "archived", label: "Archived" },
];

export function MyProductsView() {
  const [tab, setTab] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [toArchive, setToArchive] = useState<SellerProduct | null>(null);
  const [busy, setBusy] = useState(false);

  const query = new URLSearchParams({ page: String(page), limit: "8" });
  if (tab) query.set("status", tab);
  if (search) query.set("search", search);

  const { data, error, loading, reload } = useApi<ListResponse>(
    `/products/mine?${query.toString()}`
  );

  const countFor = (value: string) => {
    if (!data) return undefined;
    return value === ""
      ? Object.values(data.counts).reduce((a, b) => a + b, 0)
      : data.counts[value];
  };

  const archive = async () => {
    if (!toArchive) return;
    setBusy(true);
    try {
      await api(`/products/${toArchive._id}`, { method: "DELETE" });
      toast.success("Product archived");
      setToArchive(null);
      reload();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not archive");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            const value = String(new FormData(e.currentTarget).get("q") ?? "").trim();
            setSearch(value);
            setPage(1);
          }}
        >
          <Input
            name="q"
            defaultValue={search}
            placeholder="Search your products..."
            className="w-56 sm:w-72"
          />
          <Button type="submit" variant="secondary">
            Search
          </Button>
        </form>
        <Link href="/dashboard/seller/products/add" className={linkPrimarySm}>
          <Plus className="size-4" />
          Add Product
        </Link>
      </div>

      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.label}
            type="button"
            onClick={() => {
              setTab(t.value);
              setPage(1);
            }}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
              tab === t.value
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:text-foreground"
            )}
          >
            {t.label}
            {countFor(t.value) !== undefined && (
              <span className="ml-1.5 opacity-80">({countFor(t.value)})</span>
            )}
          </button>
        ))}
      </div>

      {error && (
        <div className="flex items-center justify-between rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm">
          <span>{error}</span>
          <Button size="sm" variant="outline" onClick={reload}>
            Retry
          </Button>
        </div>
      )}

      <div
        className={cn(
          "overflow-hidden rounded-xl border border-border bg-card transition-opacity",
          loading && "opacity-60"
        )}
      >
        {!data ? (
          <div className="space-y-3 p-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-14 animate-pulse rounded-md bg-muted" />
            ))}
          </div>
        ) : data.data.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-14 text-center">
            <span className="mb-3 flex size-12 items-center justify-center rounded-full bg-accent text-primary">
              <PackageOpen className="size-6" />
            </span>
            <p className="font-medium">No products found</p>
            <p className="text-sm text-muted-foreground">
              {search || tab
                ? "Try a different search or status."
                : "Add your first product to start selling."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="border-b border-border bg-muted/50 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-medium">Product</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Price</th>
                  <th className="px-4 py-3 font-medium">Sales</th>
                  <th className="px-4 py-3 font-medium">Rating</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Created</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {data.data.map((p) => {
                  const hasDiscount =
                    p.discountPrice !== undefined && p.discountPrice < p.price;
                  return (
                    <tr key={p._id} className="align-top hover:bg-muted/30">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="relative size-12 shrink-0 overflow-hidden rounded-md bg-muted">
                            <Image
                              src={p.thumbnail}
                              alt=""
                              fill
                              sizes="48px"
                              className="object-cover"
                            />
                          </div>
                          <span className="line-clamp-2 max-w-48 font-medium">
                            {p.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {p.categoryName}
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-medium">{formatPrice(p.finalPrice)}</span>
                        {hasDiscount && (
                          <span className="ml-1 text-xs text-muted-foreground line-through">
                            {formatPrice(p.price)}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">{p.totalSales}</td>
                      <td className="px-4 py-3">
                        <RatingStars rating={p.avgRating} count={p.reviewCount} />
                      </td>
                      <td className="max-w-56 px-4 py-3">
                        <StatusBadge status={p.status} />
                        {p.status === "rejected" && p.rejectionReason && (
                          <p className="mt-1.5 text-xs text-destructive">
                            Reason: {p.rejectionReason}
                          </p>
                        )}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {formatDate(p.createdAt)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          {p.status === "approved" && (
                            <Link href={`/products/${p._id}`} className={linkOutlineSm}>
                              View
                            </Link>
                          )}
                          {p.status !== "archived" && (
                            <>
                              <Link
                                href={`/dashboard/seller/products/${p._id}/edit`}
                                className={linkOutlineSm}
                              >
                                Edit
                              </Link>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="text-destructive hover:text-destructive"
                                onClick={() => setToArchive(p)}
                              >
                                Archive
                              </Button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {data && data.pagination.totalPages > 1 && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            Page {data.pagination.page} of {data.pagination.totalPages}
          </span>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              isDisabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Previous
            </Button>
            <Button
              size="sm"
              variant="outline"
              isDisabled={page >= data.pagination.totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={toArchive !== null}
        title="Archive this product?"
        description={`"${toArchive?.name ?? ""}" will be removed from the marketplace. Buyers who already purchased it keep their access.`}
        confirmLabel="Archive"
        destructive
        busy={busy}
        onConfirm={archive}
        onCancel={() => setToArchive(null)}
      />
    </div>
  );
}