"use client";

import { useQueryUpdater } from "@/hooks/use-query-updater";
import { SORT_OPTIONS } from "@/constants/explore";

export function SortSelect() {
  const { update, searchParams } = useQueryUpdater();
  const current = searchParams.get("sort") ?? "newest";

  return (
    <div className="flex items-center gap-2 text-sm">
      <label htmlFor="sort" className="text-muted-foreground">
        Sort by
      </label>
      <select
        id="sort"
        value={current}
        onChange={(e) =>
          update({ sort: e.target.value === "newest" ? undefined : e.target.value })
        }
        className="h-9 rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}