"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export function SearchBox({
  placeholder = "Search templates, UI kits, source code...",
  className,
}: {
  placeholder?: string;
  className?: string;
}) {
  const router = useRouter();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const value = String(new FormData(e.currentTarget).get("q") ?? "").trim();
        router.push(
          value ? `/products?search=${encodeURIComponent(value)}` : "/products"
        );
      }}
      className={cn(
        "flex w-full items-center gap-2 rounded-xl border border-border bg-card p-1.5 shadow-sm transition-shadow focus-within:shadow-md focus-within:ring-[3px] focus-within:ring-ring/30",
        className
      )}
    >
      <Search className="ml-3 size-5 shrink-0 text-muted-foreground" />
      <input
        name="q"
        type="text"
        placeholder={placeholder}
        aria-label="Search products"
        className="h-10 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
      />
      <button
        type="submit"
        className="h-10 shrink-0 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 active:scale-95"
      >
        Search
      </button>
    </form>
  );
}