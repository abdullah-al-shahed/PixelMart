import type { Metadata } from "next";
import Link from "next/link";
import { AdminOrderDetailView } from "@/components/admin/admin-order-detail-view";

export const metadata: Metadata = { title: "Order Details | PixelMart Admin" };

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div className="space-y-6">
      <div>
        <Link href="/dashboard/admin/orders" className="text-sm text-primary hover:underline">
          ← All orders
        </Link>
        <h1 className="mt-1 text-2xl font-bold tracking-tight">Order details</h1>
      </div>
      <AdminOrderDetailView id={id} />
    </div>
  );
}