import type { Metadata } from "next";
import { BuyerOverviewView } from "@/components/buyer/buyer-overview-view";

export const metadata: Metadata = { title: "Buyer Overview | PixelMart" };

export default function BuyerOverviewPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Overview</h1>
      <BuyerOverviewView />
    </div>
  );
}