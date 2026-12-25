import { formatDate, formatPrice } from "@/lib/format";
import { PaymentBadge } from "@/components/buyer/payment-badge";
import type { PaymentInfo } from "@/types/admin";

export function TransactionCard({ payment }: { payment: PaymentInfo | null }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="mb-3 font-semibold">Transaction</h2>
      {!payment ? (
        <p className="text-sm text-muted-foreground">
          No payment has been recorded for this order yet.
        </p>
      ) : (
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">Transaction ID</dt>
            <dd className="break-all text-right font-mono text-xs">
              {payment.transactionId ?? "-"}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Status</dt>
            <dd>
              {payment.status ? <PaymentBadge value={payment.status} /> : "-"}
            </dd>
          </div>
          {payment.amount !== undefined && (
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Amount</dt>
              <dd className="font-semibold">{formatPrice(payment.amount)}</dd>
            </div>
          )}
          {payment.gateway && (
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Gateway</dt>
              <dd className="capitalize">{payment.gateway}</dd>
            </div>
          )}
          {(payment.validatedAt ?? payment.paidAt ?? payment.createdAt) && (
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Validated</dt>
              <dd>
                {formatDate(
                  (payment.validatedAt ??
                    payment.paidAt ??
                    payment.createdAt) as string,
                )}
              </dd>
            </div>
          )}
        </dl>
      )}
    </div>
  );
}
