"use client";

import { useApi } from "@/hooks/use-api";
import { formatDate, formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { PaymentBadge } from "@/components/buyer/payment-badge";
import type { AdminUserDetail } from "@/types/admin";

export function AdminUserDetailView({ id }: { id: string }) {
  const { data, error, reload } = useApi<{ data: AdminUserDetail }>(`/admin/users/${id}`);

  if (error) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <p className="text-destructive">{error}</p>
        <Button className="mt-4" onClick={reload}>Try again</Button>
      </div>
    );
  }
  if (!data) return <div className="h-64 animate-pulse rounded-xl bg-muted" />;

  const { user, stats } = data.data;
  const items = [
    { label: "Orders", value: stats.orders },
    { label: "Paid orders", value: stats.paidOrders },
    { label: "Total spent", value: formatPrice(stats.totalSpent) },
    { label: "Products", value: stats.products },
    { label: "Reviews written", value: stats.reviews },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center gap-5 rounded-xl border border-border bg-card p-6 text-center sm:flex-row sm:text-left">
        {user.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={user.image} alt={user.name} className="size-20 rounded-full border object-cover" />
        ) : (
          <div className="flex size-20 items-center justify-center rounded-full bg-primary text-2xl font-semibold text-primary-foreground">
            {user.name.charAt(0).toUpperCase()}
          </div>
        )}
        <div className="min-w-0 flex-1 space-y-1">
          <h2 className="text-xl font-bold">{user.name}</h2>
          <p className="text-sm text-muted-foreground">{user.email}</p>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1 sm:justify-start">
            <span className="rounded-full border border-border px-3 py-0.5 text-xs font-medium capitalize">
              {user.role}
            </span>
            <PaymentBadge value={user.status === "blocked" ? "blocked" : "active"} />
            {user.createdAt && (
              <span className="text-xs text-muted-foreground">Joined {formatDate(user.createdAt)}</span>
            )}
          </div>
        </div>
      </div>

      {user.sellerProfile?.displayName && (
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="font-semibold">Seller profile</h3>
          <p className="mt-2 text-sm">{user.sellerProfile.displayName}</p>
          {user.sellerProfile.bio && (
            <p className="mt-1 text-sm text-muted-foreground">{user.sellerProfile.bio}</p>
          )}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
        {items.map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground">{s.label}</p>
            <p className="mt-1 text-xl font-bold">{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}