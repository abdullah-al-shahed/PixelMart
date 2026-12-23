import type { Metadata } from "next";
import { MyProductsView } from "@/components/seller/my-products-view";

export const metadata: Metadata = { title: "My Products | PixelMart" };

export default function MyProductsPage() {
  return <MyProductsView />;
}