import type { Metadata } from "next";
import { SellerEarningsView } from "@/components/seller/seller-earnings-view";

export const metadata: Metadata = { title: "Earnings | PixelMart" };

export default function SellerEarningsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Earnings</h1>
      <SellerEarningsView />
    </div>
  );
}