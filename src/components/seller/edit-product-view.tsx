"use client";

import Link from "next/link";
import { AlertTriangle, Info } from "lucide-react";
import { useApi } from "@/hooks/use-api";
import { linkOutline } from "@/lib/button-styles";
import { ProductForm } from "@/components/seller/product-form";
import type { SellerProduct } from "@/types/seller";

const back = (
  <Link href="/dashboard/seller/products" className={linkOutline}>
    Back to my products
  </Link>
);

export function EditProductView({ id }: { id: string }) {
  const { data, error } = useApi<{ data: SellerProduct }>(`/products/mine/${id}`);

  if (!data) {
    if (error) {
      return (
        <div className="mx-auto max-w-lg space-y-4 rounded-xl border border-border bg-card p-8 text-center">
          <p className="font-medium">{error}</p>
          {back}
        </div>
      );
    }
    return <div className="mx-auto h-96 max-w-3xl animate-pulse rounded-xl bg-muted" />;
  }

  const p = data.data;

  if (p.status === "archived") {
    return (
      <div className="mx-auto max-w-lg space-y-4 rounded-xl border border-border bg-card p-8 text-center">
        <p className="font-medium">Archived products cannot be edited.</p>
        {back}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {p.status === "rejected" && (
        <div className="mx-auto flex max-w-3xl gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-destructive" />
          <div>
            <p className="font-medium">This product was rejected</p>
            {p.rejectionReason && (
              <p className="mt-1 text-muted-foreground">Reason: {p.rejectionReason}</p>
            )}
          </div>
        </div>
      )}
      <div className="mx-auto flex max-w-3xl gap-3 rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">
        <Info className="mt-0.5 size-5 shrink-0 text-primary" />
        Saving changes sends this product back to the admin for approval, and it
        will be hidden from the marketplace until it is approved again.
      </div>

      <ProductForm
        key={p._id}
        productId={p._id}
        initial={{
          name: p.name,
          categoryId: p.categoryId,
          shortDescription: p.shortDescription,
          description: p.description,
          price: String(p.price),
          discountPrice: p.discountPrice !== undefined ? String(p.discountPrice) : "",
          tags: p.tags.join(", "),
          thumbnail: [p.thumbnail],
          previewImages: p.previewImages,
          file: {
            key: p.fileKey,
            name: p.fileKey.split("/").pop() ?? "product file",
            type: p.fileType,
            sizeLabel: p.fileSize,
          },
        }}
      />
    </div>
  );
}