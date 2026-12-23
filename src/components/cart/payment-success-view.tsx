"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, Clock, Loader2, XCircle } from "lucide-react";
import { useApi } from "@/hooks/use-api";
import { clearCart } from "@/lib/cart";
import { formatDate, formatPrice } from "@/lib/format";
import { linkOutline, linkPrimary } from "@/lib/button-styles";
import { Button } from "@/components/ui/button";
import type { Order } from "@/types/order";

export function PaymentSuccessView({ sessionId }: { sessionId: string | null }) {
  const router = useRouter();
  const { data, error, reload } = useApi<{ data: Order }>(
    sessionId
      ? `/checkout/verify?session_id=${encodeURIComponent(sessionId)}`
      : null
  );
  const order = data?.data;

  useEffect(() => {
    if (!order) return;
    if (order.paymentStatus === "paid") clearCart();
    if (order.paymentStatus === "failed") router.replace("/payment/failed");
  }, [order, router]);

  const card = (children: React.ReactNode) => (
    <div className="mx-auto max-w-lg rounded-xl border border-border bg-card p-8 text-center">
      {children}
    </div>
  );

  if (!sessionId) {
    return card(
      <>
        <XCircle className="mx-auto size-12 text-destructive" />
        <h1 className="mt-4 text-xl font-semibold">Missing payment reference</h1>
        <p className="mt-1 text-muted-foreground">
          We could not find the payment to verify.
        </p>
        <Link href="/dashboard/buyer/purchases" className={`${linkOutline} mt-6`}>
          View my purchases
        </Link>
      </>
    );
  }

  if (!order) {
    if (error) {
      return card(
        <>
          <XCircle className="mx-auto size-12 text-destructive" />
          <h1 className="mt-4 text-xl font-semibold">Could not verify payment</h1>
          <p className="mt-1 text-muted-foreground">{error}</p>
          <Button className="mt-6" onClick={reload}>
            Try again
          </Button>
        </>
      );
    }
    return card(
      <>
        <Loader2 className="mx-auto size-12 animate-spin text-primary" />
        <h1 className="mt-4 text-xl font-semibold">Confirming your payment...</h1>
        <p className="mt-1 text-muted-foreground">Please do not close this page.</p>
      </>
    );
  }

  if (order.paymentStatus === "pending") {
    return card(
      <>
        <Clock className="mx-auto size-12 text-primary" />
        <h1 className="mt-4 text-xl font-semibold">Payment is processing</h1>
        <p className="mt-1 text-muted-foreground">
          Your bank is still confirming the payment. This can take a moment.
        </p>
        <Button className="mt-6" onClick={reload}>
          Refresh status
        </Button>
      </>
    );
  }

  if (order.paymentStatus === "cancelled") {
    return card(
      <>
        <XCircle className="mx-auto size-12 text-muted-foreground" />
        <h1 className="mt-4 text-xl font-semibold">This payment was cancelled</h1>
        <Link href="/cart" className={`${linkPrimary} mt-6`}>
          Back to cart
        </Link>
      </>
    );
  }

  return card(
    <>
      <CheckCircle2 className="mx-auto size-12 text-chart-5" />
      <h1 className="mt-4 text-2xl font-bold">Payment successful</h1>
      <p className="mt-1 text-muted-foreground">
        Thank you for your purchase. Your files are ready to download.
      </p>

      <div className="mt-6 space-y-3 rounded-lg bg-muted/50 p-4 text-left text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Order</span>
          <span className="font-medium">#{order._id.slice(-8).toUpperCase()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Date</span>
          <span>{formatDate(order.paidAt ?? order.createdAt)}</span>
        </div>
        <ul className="space-y-1 border-t border-border pt-3">
          {order.items.map((i) => (
            <li key={i.productId} className="flex justify-between gap-3">
              <span className="line-clamp-1">{i.name}</span>
              <span>{formatPrice(i.finalPrice)}</span>
            </li>
          ))}
        </ul>
        <div className="flex justify-between border-t border-border pt-3 font-bold">
          <span>Total paid</span>
          <span>{formatPrice(order.total)}</span>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/dashboard/buyer/purchases" className={linkPrimary}>
          Go to my purchases
        </Link>
        <Link href="/products" className={linkOutline}>
          Continue shopping
        </Link>
      </div>
    </>
  );
}