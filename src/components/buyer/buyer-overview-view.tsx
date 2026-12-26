"use client";

import Link from "next/link";
import { DollarSign, MessageSquare, Package, ShoppingBag } from "lucide-react";
import { useApi } from "@/hooks/use-api";
import { formatDate, formatPrice } from "@/lib/format";
import { linkPrimary } from "@/lib/button-styles";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/dashboard/stat-card";
import { BarChart } from "@/components/dashboard/bar-chart";
import type { BuyerStats } from "@/types/buyer";

export function BuyerOverviewView() {
  const { data, error, reload } = useApi<{ data: BuyerStats }>("/buyer/stats");

  if (error) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <p className="text-destructive">{error}</p>
        <Button className="mt-4" onClick={reload}>
          Try again
        </Button>
      </div>
    );
  }
  if (!data) return <div className="h-72 animate-pulse rounded-xl bg-muted" />;

  const { totals, monthly, recent, downloads } = data.data;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Orders"
          value={String(totals.orders)}
          icon={<ShoppingBag className="size-5" />}
        />
        <StatCard
          label="Total spent"
          value={formatPrice(totals.spent)}
          icon={<DollarSign className="size-5" />}
        />
        <StatCard
          label="Downloadable products"
          value={String(totals.products)}
          icon={<Package className="size-5" />}
        />
        <StatCard
          label="Reviews written"
          value={String(totals.reviews)}
          icon={<MessageSquare className="size-5" />}
        />
      </div>

      <div className="rounded-xl border border-border bg-card p-5">
        <h2 className="mb-4 font-semibold">Spending, last 6 months</h2>
        <BarChart data={monthly} format={formatPrice} />
      </div>

      <div className="rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border p-5">
          <h2 className="font-semibold">Recent purchases</h2>
          <Link
            href="/dashboard/buyer/purchases"
            className="text-sm text-primary hover:underline"
          >
            View all
          </Link>
        </div>
        {recent.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-muted-foreground">
              You have not bought anything yet.
            </p>
            <Link href="/products" className={`${linkPrimary} mt-4`}>
              Explore Products
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-border text-sm">
            {recent.map((o) => (
              <li key={o._id}>
                <Link
                  href={`/dashboard/buyer/purchases/${o._id}`}
                  className="flex items-center justify-between gap-3 p-4 hover:bg-muted/50"
                >
                  <div className="min-w-0">
                    <p className="line-clamp-1 font-medium">
                      {o.names.join(", ")}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(o.paidAt)}
                    </p>
                  </div>
                  <span className="shrink-0 font-semibold">
                    {formatPrice(o.total)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="rounded-xl border border-border bg-card">
        <div className="border-b border-border p-5">
          <h2 className="font-semibold">Recently accessed downloads</h2>
        </div>
        {downloads.length === 0 ? (
          <p className="p-8 text-center text-sm text-muted-foreground">
            Files you download will appear here.
          </p>
        ) : (
          <ul className="divide-y divide-border text-sm">
            {downloads.map((d) => (
              <li key={`${d.orderId}-${d.productId}`}>
                <Link
                  href={`/dashboard/buyer/purchases/${d.orderId}`}
                  className="flex items-center justify-between gap-3 p-4 hover:bg-muted/50"
                >
                  <span className="line-clamp-1 font-medium">{d.name}</span>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {formatDate(d.at)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
