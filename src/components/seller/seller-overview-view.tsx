"use client";

import Link from "next/link";
import { Boxes, DollarSign, Hourglass, ShoppingBag } from "lucide-react";
import { useApi } from "@/hooks/use-api";
import { formatPrice } from "@/lib/format";
import { linkPrimarySm } from "@/lib/button-styles";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/dashboard/stat-card";
import { BarChart } from "@/components/dashboard/bar-chart";
import type { SellerStats } from "@/types/seller-stats";
import { SellerHighlights } from "@/components/seller/seller-highlights";

export function SellerOverviewView() {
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

  const { totals, monthly, products } = data.data;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Net earnings"
          value={formatPrice(totals.net)}
          icon={<DollarSign className="size-5" />}
          hint="After 10% platform fee"
        />
        <StatCard
          label="Total sales"
          value={String(totals.units)}
          icon={<ShoppingBag className="size-5" />}
          hint="Products sold"
        />
        <StatCard
          label="Products"
          value={String(products.total)}
          icon={<Boxes className="size-5" />}
          hint={`${products.approved} approved`}
        />
        <StatCard
          label="Pending review"
          value={String(products.pending)}
          icon={<Hourglass className="size-5" />}
          hint={`${products.rejected} rejected`}
        />
        <SellerHighlights />
      </div>

      <div className="rounded-xl border border-border bg-card p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold">Earnings, last 6 months</h2>
          <Link href="/dashboard/seller/products/add" className={linkPrimarySm}>
            Add product
          </Link>
        </div>
        <BarChart data={monthly} format={formatPrice} />
      </div>
    </div>
  );
}