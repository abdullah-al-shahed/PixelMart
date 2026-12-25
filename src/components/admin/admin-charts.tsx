"use client";

import { useApi } from "@/hooks/use-api";
import type { AdminCharts as AdminChartsData } from "@/types/admin";

export function AdminCharts() {
  const { data, error } = useApi<{ data: AdminChartsData }>("/admin/charts");

  if (error) {
    return <p className="text-sm text-destructive">{error}</p>;
  }
  if (!data) {
    return (
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="h-72 animate-pulse rounded-xl bg-muted" />
        <div className="h-72 animate-pulse rounded-xl bg-muted" />
      </div>
    );
  }

  const { registrations, categories } = data.data;
  const maxReg = Math.max(...registrations.map((r) => r.count), 1);
  const totalProducts = categories.reduce((s, c) => s + c.count, 0);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-xl border border-border bg-card p-5">
        <h2 className="font-semibold">User registrations</h2>
        <p className="mb-4 text-sm text-muted-foreground">Last 6 months</p>
        <div className="flex h-52 items-end gap-3">
          {registrations.map((r) => (
            <div key={r.month} className="flex h-full flex-1 flex-col justify-end gap-1">
              <span className="text-center text-xs font-medium">{r.count}</span>
              <div
                className="w-full rounded-t-md bg-primary"
                style={{ height: `${(r.count / maxReg) * 80}%`, minHeight: r.count ? 4 : 2 }}
              />
              <span className="text-center text-xs text-muted-foreground">{r.month}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-5">
        <h2 className="font-semibold">Category distribution</h2>
        <p className="mb-4 text-sm text-muted-foreground">Approved products by category</p>
        {categories.length === 0 ? (
          <p className="text-sm text-muted-foreground">No approved products yet.</p>
        ) : (
          <ul className="space-y-3">
            {categories.map((c) => {
              const pct = totalProducts ? Math.round((c.count / totalProducts) * 100) : 0;
              return (
                <li key={c.name}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span>{c.name}</span>
                    <span className="text-muted-foreground">
                      {c.count} · {pct}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-muted">
                    <div className="h-2 rounded-full bg-primary" style={{ width: `${pct}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}