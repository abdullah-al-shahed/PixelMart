import type { Metadata } from "next";
import { SellerOverviewView } from "@/components/seller/seller-overview-view";

export const metadata: Metadata = { title: "Seller Overview | PixelMart" };

export default function SellerOverviewPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Overview</h1>
      <SellerOverviewView />
    </div>
  );
}