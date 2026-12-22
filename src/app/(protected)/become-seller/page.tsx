import type { Metadata } from "next";
import { BecomeSellerView } from "@/components/seller/become-seller-view";

export const metadata: Metadata = {
  title: "Become a Seller | PixelMart",
};

export default function BecomeSellerPage() {
  return <BecomeSellerView />;
}