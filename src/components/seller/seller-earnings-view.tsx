"use client";

import { Banknote, Percent, Wallet } from "lucide-react";
import { useApi } from "@/hooks/use-api";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/dashboard/stat-card";
import { BarChart } from "@/components/dashboard/bar-chart";
import type { SellerStats } from "@/types/seller-stats";

export function SellerEarningsView() {
  const { data, error, reload } = useApi<{ data: SellerStats }>("/seller/stats");

  if (error) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <p className="text-destructive">{error}</p>
        <Button className="mt-4" onClick={reload}>Try again</Button>
      </div>
    );
  }
  if (!data) return <div className="h-72 animate-pulse rounded-xl bg-muted" />;

  const { totals, monthly, topProducts } = data.data;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Gross sales"
          value={formatPrice(totals.gross)}
          icon={<Banknote className="size-5" />}
        />
        <StatCard
          label="Platform commission (10%)"
          value={`-${formatPrice(totals.commission)}`}
          icon={<Percent className="size-5" />}
        />
        <StatCard
          label="Net earnings (90%)"
          value={formatPrice(totals.net)}
          icon={<Wallet className="size-5" />}
        />
      </div>

      <div className="rounded-xl border border-border bg-card p-5">
        <h2 className="mb-4 font-semibold">Monthly net earnings</h2>
        <BarChart data={monthly} format={formatPrice} />
      </div>

      <div className="rounded-xl border border-border bg-card">
        <h2 className="border-b border-border p-5 font-semibold">Top products</h2>
        {topProducts.length === 0 ? (
          <p className="p-5 text-sm text-muted-foreground">No sales yet.</p>
        ) : (
          <ul className="divide-y divide-border">
            {topProducts.map((p) => (
              <li key={p.productId} className="flex items-center justify-between gap-3 p-4 text-sm">
                <span className="line-clamp-1 font-medium">{p.name}</span>
                <span className="shrink-0 text-muted-foreground">
                  {p.units} sold · <span className="font-semibold text-foreground">{formatPrice(p.net)}</span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}