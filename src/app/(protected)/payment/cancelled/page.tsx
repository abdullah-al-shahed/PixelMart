import type { Metadata } from "next";
import Link from "next/link";
import { XCircle } from "lucide-react";
import { linkOutline, linkPrimary } from "@/lib/button-styles";

export const metadata: Metadata = { title: "Payment Cancelled | PixelMart" };

export default function PaymentCancelledPage() {
  return (
    <div className="px-4 py-16">
      <div className="mx-auto max-w-lg rounded-xl border border-border bg-card p-8 text-center">
        <XCircle className="mx-auto size-12 text-muted-foreground" />
        <h1 className="mt-4 text-2xl font-bold">Payment cancelled</h1>
        <p className="mt-1 text-muted-foreground">
          You were not charged. Your cart is still saved, so you can try again
          whenever you are ready.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/checkout" className={linkPrimary}>Return to checkout</Link>
          <Link href="/products" className={linkOutline}>Keep browsing</Link>
        </div>
      </div>
    </div>
  );
}