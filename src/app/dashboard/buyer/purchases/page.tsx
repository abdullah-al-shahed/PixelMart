import type { Metadata } from "next";
import { PurchasesView } from "@/components/buyer/purchases-view";

export const metadata: Metadata = { title: "My Purchases | PixelMart" };

export default function PurchasesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">My purchases</h1>
      <PurchasesView />
    </div>
  );
}