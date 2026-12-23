import type { Metadata } from "next";
import { EditProductView } from "@/components/seller/edit-product-view";

export const metadata: Metadata = { title: "Edit Product | PixelMart" };

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <EditProductView id={id} />;
}