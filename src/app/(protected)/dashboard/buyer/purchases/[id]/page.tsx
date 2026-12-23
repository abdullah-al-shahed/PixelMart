import type { Metadata } from "next";
import Link from "next/link";
import { OrderDetailView } from "@/components/buyer/order-detail-view";

export const metadata: Metadata = { title: "Order Details | PixelMart" };

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/dashboard/buyer/purchases"
          className="text-sm text-primary hover:underline"
        >
          ← All purchases
        </Link>
        <h1 className="mt-1 text-2xl font-bold tracking-tight">Order details</h1>
      </div>
      <OrderDetailView id={id} />
    </div>
  );
}