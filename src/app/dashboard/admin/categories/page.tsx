import type { Metadata } from "next";
import { AdminCategoriesView } from "@/components/admin/admin-categories-view";

export const metadata: Metadata = { title: "Categories | PixelMart Admin" };

export default function AdminCategoriesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Categories</h1>
      <AdminCategoriesView />
    </div>
  );
}