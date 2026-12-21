"use client";

import { useState } from "react";
import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useQueryUpdater } from "@/hooks/use-query-updater";
import { FILE_TYPES, FILTER_KEYS, RATING_OPTIONS } from "@/constants/explore";
import type { Category } from "@/types/product";

const selectClass =
  "h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50";

export function ExploreFilters({ categories }: { categories: Category[] }) {
  const { update, searchParams } = useQueryUpdater();
  const [open, setOpen] = useState(false);

  const category = searchParams.get("category") ?? "";
  const rating = searchParams.get("rating") ?? "";
  const fileType = searchParams.get("fileType") ?? "";
  const minPrice = searchParams.get("minPrice") ?? "";
  const maxPrice = searchParams.get("maxPrice") ?? "";

  const activeCount = FILTER_KEYS.filter(
    (k) => k !== "search" && searchParams.get(k)
  ).length;

  const applyPrice = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const min = String(form.get("minPrice") ?? "").trim();
    const max = String(form.get("maxPrice") ?? "").trim();

    if ((min && Number(min) < 0) || (max && Number(max) < 0)) {
      toast.error("Price cannot be negative");
      return;
    }
    if (min && max && Number(min) > Number(max)) {
      toast.error("Minimum price cannot be greater than maximum price");
      return;
    }
    update({ minPrice: min || undefined, maxPrice: max || undefined });
  };

  return (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      <Button
        type="button"
        variant="outline"
        className="w-full justify-between lg:hidden"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="flex items-center gap-2">
          <SlidersHorizontal className="size-4" />
          Filters
        </span>
        {activeCount > 0 && (
          <span className="rounded-full bg-primary px-2 text-xs text-primary-foreground">
            {activeCount}
          </span>
        )}
      </Button>

      <div
        className={`${open ? "block" : "hidden"} mt-3 space-y-5 rounded-xl border border-border bg-card p-4 lg:mt-0 lg:block`}
      >
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Filters</h2>
          {activeCount > 0 && (
            <Link
              href={
                searchParams.get("search")
                  ? `/products?search=${encodeURIComponent(searchParams.get("search")!)}`
                  : "/products"
              }
              className="text-xs text-primary hover:underline"
            >
              Clear all
            </Link>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <select
            id="category"
            className={selectClass}
            value={category}
            onChange={(e) => update({ category: e.target.value || undefined })}
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c._id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <form
          key={`${minPrice}-${maxPrice}`}
          onSubmit={applyPrice}
          className="space-y-2"
        >
          <Label>Price range ($)</Label>
          <div className="flex items-center gap-2">
            <Input
              name="minPrice"
              type="number"
              min={0}
              placeholder="Min"
              defaultValue={minPrice}
            />
            <span className="text-muted-foreground">-</span>
            <Input
              name="maxPrice"
              type="number"
              min={0}
              placeholder="Max"
              defaultValue={maxPrice}
            />
          </div>
          <Button type="submit" size="sm" variant="secondary" className="w-full">
            Apply price
          </Button>
        </form>

        <div className="space-y-2">
          <Label htmlFor="rating">Rating</Label>
          <select
            id="rating"
            className={selectClass}
            value={rating}
            onChange={(e) => update({ rating: e.target.value || undefined })}
          >
            <option value="">Any rating</option>
            {RATING_OPTIONS.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="fileType">File type</Label>
          <select
            id="fileType"
            className={selectClass}
            value={fileType}
            onChange={(e) => update({ fileType: e.target.value || undefined })}
          >
            <option value="">All file types</option>
            {FILE_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>
    </aside>
  );
}