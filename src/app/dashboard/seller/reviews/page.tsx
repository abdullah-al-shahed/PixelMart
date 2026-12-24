import type { Metadata } from "next";
import { SellerReviewsView } from "@/components/seller/seller-reviews-view";

export const metadata: Metadata = { title: "Reviews | PixelMart" };

export default function SellerReviewsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Reviews</h1>
      <SellerReviewsView />
    </div>
  );
}