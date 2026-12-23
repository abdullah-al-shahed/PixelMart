import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { linkOutline, linkPrimary } from "@/lib/button-styles";

export const metadata: Metadata = { title: "Payment Failed | PixelMart" };

export default function PaymentFailedPage() {
  return (
    <div className="px-4 py-16">
      <div className="mx-auto max-w-lg rounded-xl border border-border bg-card p-8 text-center">
        <AlertTriangle className="mx-auto size-12 text-destructive" />
        <h1 className="mt-4 text-2xl font-bold">Payment failed</h1>
        <p className="mt-1 text-muted-foreground">
          We could not complete your payment. You were not charged. Please try
          again or use a different card.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/checkout" className={linkPrimary}>Try again</Link>
          <Link href="/cart" className={linkOutline}>Back to cart</Link>
        </div>
      </div>
    </div>
  );
}