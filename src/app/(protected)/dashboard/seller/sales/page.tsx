import type { Metadata } from "next";
import { SellerSalesView } from "@/components/seller/seller-sales-view";

export const metadata: Metadata = { title: "Sales | PixelMart" };

export default function SellerSalesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Sales</h1>
      <SellerSalesView />
    </div>
  );
}