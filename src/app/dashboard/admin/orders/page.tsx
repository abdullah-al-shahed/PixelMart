import type { Metadata } from "next";
import { AdminOrdersView } from "@/components/admin/admin-orders-view";

export const metadata: Metadata = { title: "Orders | PixelMart Admin" };

export default function AdminOrdersPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Orders</h1>
      <AdminOrdersView />
    </div>
  );
}