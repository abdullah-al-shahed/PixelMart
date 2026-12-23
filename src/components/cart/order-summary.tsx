import { formatPrice } from "@/lib/format";

export function OrderSummary({
  count,
  totals,
  children,
}: {
  count: number;
  totals: { subtotal: number; discount: number; total: number };
  children?: React.ReactNode;
}) {
  return (
    <aside className="h-fit space-y-4 rounded-xl border border-border bg-card p-5 lg:sticky lg:top-24">
      <h2 className="font-semibold">Order summary</h2>
      <dl className="space-y-2 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted-foreground">
            Subtotal ({count} item{count === 1 ? "" : "s"})
          </dt>
          <dd>{formatPrice(totals.subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Discount</dt>
          <dd className={totals.discount > 0 ? "text-chart-5" : ""}>
            {totals.discount > 0 ? `-${formatPrice(totals.discount)}` : formatPrice(0)}
          </dd>
        </div>
        <div className="flex justify-between border-t border-border pt-3 text-base font-bold">
          <dt>Final amount</dt>
          <dd>{formatPrice(totals.total)}</dd>
        </div>
      </dl>
      {children}
    </aside>
  );
}