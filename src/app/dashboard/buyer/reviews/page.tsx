import type { Metadata } from "next";
import { MyReviewsView } from "@/components/buyer/my-reviews-view";

export const metadata: Metadata = { title: "My Reviews | PixelMart" };

export default function MyReviewsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">My reviews</h1>
      <MyReviewsView />
    </div>
  );
}