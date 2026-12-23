import type { Metadata } from "next";
import { AdminReviewsView } from "@/components/admin/admin-reviews-view";

export const metadata: Metadata = { title: "Reviews | PixelMart Admin" };

export default function AdminReviewsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Reviews</h1>
      <AdminReviewsView />
    </div>
  );
}