import type { Metadata } from "next";
import { AdminOverviewView } from "@/components/admin/admin-overview-view";

export const metadata: Metadata = { title: "Admin Overview | PixelMart" };

export default function AdminOverviewPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Overview</h1>
      <AdminOverviewView />
    </div>
  );
}