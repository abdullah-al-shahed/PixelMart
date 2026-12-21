"use client";

import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useQueryUpdater } from "@/hooks/use-query-updater";

export function ExploreSearch() {
  const { update, searchParams } = useQueryUpdater();
  const current = searchParams.get("search") ?? "";

  return (
    <form
      key={current}
      onSubmit={(e) => {
        e.preventDefault();
        const value = String(new FormData(e.currentTarget).get("search") ?? "");
        update({ search: value.trim() || undefined });
      }}
      className="flex gap-2"
    >
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          name="search"
          defaultValue={current}
          placeholder="Search by name, creator, tag or asset type..."
          className="h-11 pl-9 pr-9"
        />
        {current && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => update({ search: undefined })}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        )}
      </div>
      <Button type="submit" className="h-11 px-6">
        Search
      </Button>
    </form>
  );
}