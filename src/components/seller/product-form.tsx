"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { api, ApiClientError } from "@/lib/api";
import { useApi } from "@/hooks/use-api";
import { linkOutline } from "@/lib/button-styles";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ImageUploader } from "@/components/shared/image-uploader";
import {
  FileUploader,
  type UploadedFile,
} from "@/components/shared/file-uploader";
import type { Category } from "@/types/product";

export interface ProductFormValues {
  name: string;
  categoryId: string;
  shortDescription: string;
  description: string;
  price: string;
  discountPrice: string;
  tags: string;
  thumbnail: string[];
  previewImages: string[];
  file: UploadedFile | null;
}

const EMPTY: ProductFormValues = {
  name: "",
  categoryId: "",
  shortDescription: "",
  description: "",
  price: "",
  discountPrice: "",
  tags: "",
  thumbnail: [],
  previewImages: [],
  file: null,
};

const selectClass =
  "h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50";

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-4 rounded-xl border border-border bg-card p-5 sm:p-6">
      <div>
        <h2 className="font-semibold">{title}</h2>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {children}
    </section>
  );
}

export function ProductForm({
  initial,
  productId,
}: {
  initial?: Partial<ProductFormValues>;
  productId?: string;
}) {
  const router = useRouter();
  const [values, setValues] = useState<ProductFormValues>({
    ...EMPTY,
    ...initial,
  });
  const [busyCount, setBusyCount] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const { data: categoriesRes } = useApi<{ data: Category[] }>("/categories");
  const categories = categoriesRes?.data ?? [];

  const set = <K extends keyof ProductFormValues>(
    key: K,
    value: ProductFormValues[K]
  ) => setValues((v) => ({ ...v, [key]: value }));

  const onBusy = (busy: boolean) =>
    setBusyCount((c) => Math.max(c + (busy ? 1 : -1), 0));

  const validate = (): string | null => {
    if (values.name.trim().length < 3) return "Product name must be at least 3 characters";
    if (!values.categoryId) return "Please choose a category";
    if (values.shortDescription.trim().length < 20)
      return "Short description must be at least 20 characters";
    if (values.description.trim().length < 50)
      return "Full description must be at least 50 characters";
    if (values.thumbnail.length === 0) return "Please upload a thumbnail image";
    if (values.previewImages.length === 0) return "Please upload at least one preview image";

    const price = Number(values.price);
    if (!Number.isFinite(price) || price <= 0) return "Enter a valid regular price";
    if (values.discountPrice.trim() !== "") {
      const d = Number(values.discountPrice);
      if (!Number.isFinite(d) || d <= 0 || d >= price)
        return "Discount price must be more than 0 and less than the regular price";
    }
    const tags = values.tags.split(",").map((t) => t.trim()).filter(Boolean);
    if (tags.length === 0) return "Add at least one tag";
    if (!values.file) return "Please upload the product file";
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const problem = validate();
    if (problem) {
      toast.error(problem);
      return;
    }

    setSubmitting(true);
    try {
      await api(productId ? `/products/${productId}` : "/products", {
        method: productId ? "PATCH" : "POST",
        body: {
          name: values.name.trim(),
          categoryId: values.categoryId,
          shortDescription: values.shortDescription.trim(),
          description: values.description.trim(),
          thumbnail: values.thumbnail[0],
          previewImages: values.previewImages,
          price: Number(values.price),
          discountPrice: values.discountPrice.trim()
            ? Number(values.discountPrice)
            : undefined,
          tags: values.tags.split(",").map((t) => t.trim()).filter(Boolean),
          fileType: values.file?.type,
          fileKey: values.file?.key,
        },
      });
      toast.success(
        productId
          ? "Product updated and sent for re-approval"
          : "Product submitted for admin approval"
      );
      router.push("/dashboard/seller/products");
      router.refresh();
    } catch (err) {
      toast.error(
        err instanceof ApiClientError ? err.message : "Could not save the product"
      );
      setSubmitting(false);
    }
  };

  const uploading = busyCount > 0;

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-3xl space-y-6">
      <Section title="Basic information">
        <div className="space-y-2">
          <Label htmlFor="name">Product name</Label>
          <Input
            id="name"
            value={values.name}
            maxLength={100}
            onChange={(e) => set("name", e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="categoryId">Category</Label>
          <select
            id="categoryId"
            className={selectClass}
            value={values.categoryId}
            onChange={(e) => set("categoryId", e.target.value)}
          >
            <option value="">Select a category</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="shortDescription">Short description</Label>
          <Input
            id="shortDescription"
            value={values.shortDescription}
            maxLength={200}
            placeholder="One or two sentences shown on product cards"
            onChange={(e) => set("shortDescription", e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="description">Full description</Label>
          <Textarea
            id="description"
            rows={6}
            value={values.description}
            maxLength={5000}
            onChange={(e) => set("description", e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="tags">Tags</Label>
          <Input
            id="tags"
            value={values.tags}
            placeholder="ui, dashboard, figma (comma separated)"
            onChange={(e) => set("tags", e.target.value)}
          />
        </div>
      </Section>

      <Section
        title="Images"
        description="JPG, PNG or WEBP, up to 5 MB each."
      >
        <div className="space-y-2">
          <Label>Thumbnail</Label>
          <ImageUploader
            value={values.thumbnail}
            onChange={(v) => set("thumbnail", v)}
            max={1}
            onBusyChange={onBusy}
          />
        </div>
        <div className="space-y-2">
          <Label>Preview images (up to 6)</Label>
          <ImageUploader
            value={values.previewImages}
            onChange={(v) => set("previewImages", v)}
            max={6}
            onBusyChange={onBusy}
          />
        </div>
      </Section>

      <Section title="Pricing" description="Prices are in US dollars.">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="price">Regular price ($)</Label>
            <Input
              id="price"
              type="number"
              min={0}
              step="0.01"
              value={values.price}
              onChange={(e) => set("price", e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="discountPrice">Discount price ($, optional)</Label>
            <Input
              id="discountPrice"
              type="number"
              min={0}
              step="0.01"
              value={values.discountPrice}
              onChange={(e) => set("discountPrice", e.target.value)}
            />
          </div>
        </div>
      </Section>

      <Section
        title="Digital product file"
        description="Stored privately. Buyers can download it only after a successful payment."
      >
        <FileUploader
          value={values.file}
          onChange={(f) => set("file", f)}
          onBusyChange={onBusy}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>File type</Label>
            <Input readOnly disabled value={values.file?.type ?? "Detected after upload"} />
          </div>
          <div className="space-y-2">
            <Label>File size</Label>
            <Input readOnly disabled value={values.file?.sizeLabel ?? "Detected after upload"} />
          </div>
        </div>
      </Section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Products are reviewed by an admin before they go live.
        </p>
        <div className="flex gap-3">
          <Link href="/dashboard/seller/products" className={linkOutline}>
            Cancel
          </Link>
          <Button type="submit" size="lg" isDisabled={submitting || uploading}>
            {submitting
              ? "Saving..."
              : uploading
                ? "Uploading..."
                : productId
                  ? "Save changes"
                  : "Submit for approval"}
          </Button>
        </div>
      </div>
    </form>
  );
}