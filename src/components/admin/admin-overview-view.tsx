"use client";

import Link from "next/link";
import { Boxes, DollarSign, MessageSquare, Percent, ShoppingBag, Users } from "lucide-react";
import { useApi } from "@/hooks/use-api";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/dashboard/stat-card";
import { BarChart } from "@/components/dashboard/bar-chart";
import type { AdminStats } from "@/types/admin";
import { AdminCharts } from "@/components/admin/admin-charts";

export function AdminOverviewView() {
  const { data, error, reload } = useApi<{ data: AdminStats }>("/admin/stats");

  if (error) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <p className="text-destructive">{error}</p>
        <Button className="mt-4" onClick={reload}>Try again</Button>
      </div>
    );
  }
  if (!data) return <div className="h-72 animate-pulse rounded-xl bg-muted" />;

  const s = data.data;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          label="Users"
          value={String(s.users.total)}
          icon={<Users className="size-5" />}
          hint={`${s.users.buyer} buyers · ${s.users.seller} sellers · ${s.users.admin} admins`}
        />
        <StatCard
          label="Products"
          value={String(s.products.total)}
          icon={<Boxes className="size-5" />}
          hint={`${s.products.approved} approved · ${s.products.pending} pending`}
        />
        <StatCard
          label="Paid orders"
          value={String(s.orders.paid)}
          icon={<ShoppingBag className="size-5" />}
        />
        <StatCard
          label="Sales volume"
          value={formatPrice(s.orders.revenue)}
          icon={<DollarSign className="size-5" />}
          hint="Total paid by buyers"
        />
        <StatCard
          label="Platform earnings"
          value={formatPrice(s.orders.commission)}
          icon={<Percent className="size-5" />}
          hint="10% commission"
        />
        <StatCard
          label="Reviews"
          value={String(s.reviews)}
          icon={<MessageSquare className="size-5" />}
          hint="Visible on the site"
        />
      </div>

      <div className="rounded-xl border border-border bg-card p-5">
        <h2 className="mb-4 font-semibold">Sales volume, last 6 months</h2>
        <BarChart data={s.monthly} format={formatPrice} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card">
          <h2 className="border-b border-border p-5 font-semibold">Needs attention</h2>
          <ul className="divide-y divide-border text-sm">
            <li>
              <Link
                href="/dashboard/admin/products"
                className="flex items-center justify-between p-4 hover:bg-muted/50"
              >
                <span>Products waiting for review</span>
                <span className="font-semibold">{s.products.pending}</span>
              </Link>
            </li>
            <li>
              <Link
                href="/dashboard/admin/sellers"
                className="flex items-center justify-between p-4 hover:bg-muted/50"
              >
                <span>Seller applications pending</span>
                <span className="font-semibold">{s.pendingApplications}</span>
              </Link>
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-card">
          <h2 className="border-b border-border p-5 font-semibold">Top selling products</h2>
          {s.topProducts.length === 0 ? (
            <p className="p-5 text-sm text-muted-foreground">No products yet.</p>
          ) : (
            <ul className="divide-y divide-border text-sm">
              {s.topProducts.map((p) => (
                <li key={p.productId} className="flex items-center justify-between gap-3 p-4">
                  <Link
                    href={`/products/${p.productId}`}
                    className="line-clamp-1 font-medium hover:text-primary"
                  >
                    {p.name}
                  </Link>
                  <span className="shrink-0 text-muted-foreground">{p.totalSales} sold</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <AdminCharts />
    </div>
  );
}