import type { Metadata } from "next";
import { AdminPaymentsView } from "@/components/admin/admin-payments-view";

export const metadata: Metadata = { title: "Payments | PixelMart Admin" };

export default function AdminPaymentsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Payments</h1>
      <AdminPaymentsView />
    </div>
  );
}