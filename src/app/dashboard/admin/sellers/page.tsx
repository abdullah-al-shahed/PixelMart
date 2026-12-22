import type { Metadata } from "next";
import { SellerApplicationsView } from "@/components/admin/seller-applications-view";

export const metadata: Metadata = {
  title: "Seller Applications | PixelMart Admin",
};

export default function AdminSellersPage() {
  return <SellerApplicationsView />;
}