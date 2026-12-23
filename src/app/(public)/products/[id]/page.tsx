import { cache } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { ProductGallery } from "@/components/products/product-gallery";
import { PurchaseActions } from "@/components/products/purchase-actions";
import { RatingStars } from "@/components/shared/rating-stars";
import { formatDate, formatPrice } from "@/lib/format";
import { PublicApiError, publicGet } from "@/lib/public-api";
import type { Product } from "@/types/product";
import { ReviewsSection } from "@/components/reviews/reviews-section";

const getProduct = cache(async (id: string): Promise<Product | null> => {
  try {
    const res = await publicGet<{ data: Product }>(`/products/${id}`);
    return res.data;
  } catch (err) {
    if (
      err instanceof PublicApiError &&
      (err.status === 404 || err.status === 400)
    ) {
      return null;
    }
    throw err;
  }
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) return { title: "Product not found | PixelMart" };
  return {
    title: `${product.name} | PixelMart`,
    description: product.shortDescription,
    openGraph: { images: [product.thumbnail] },
  };
}

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  const hasDiscount =
    product.discountPrice !== undefined &&
    product.discountPrice < product.price;
  const percentOff = hasDiscount
    ? Math.round(((product.price - product.finalPrice) / product.price) * 100)
    : 0;

  const images = [product.thumbnail, ...product.previewImages];

  const facts = [
    { label: "File type", value: product.fileType },
    { label: "File size", value: product.fileSize },
    { label: "Sales", value: String(product.totalSales) },
    { label: "Last updated", value: formatDate(product.updatedAt) },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-1 text-sm text-muted-foreground"
      >
        <Link href="/" className="hover:text-primary">
          Home
        </Link>
        <ChevronRight className="size-4" />
        <Link href="/products" className="hover:text-primary">
          Explore
        </Link>
        <ChevronRight className="size-4" />
        <Link
          href={`/products?category=${product.categorySlug}`}
          className="hover:text-primary"
        >
          {product.categoryName}
        </Link>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery images={images} alt={product.name} />

        <div className="space-y-6">
          <div className="space-y-3">
            <Link
              href={`/products?category=${product.categorySlug}`}
              className="text-xs font-medium uppercase tracking-wide text-primary"
            >
              {product.categoryName}
            </Link>
            <h1 className="text-3xl font-bold tracking-tight">
              {product.name}
            </h1>
            <div className="flex flex-wrap items-center gap-4">
              <RatingStars
                rating={product.avgRating}
                count={product.reviewCount}
              />
              <span className="text-sm text-muted-foreground">
                by{" "}
                <Link
                  href={`/sellers/${product.sellerId}`}
                  className="font-medium text-foreground hover:text-primary hover:underline"
                >
                  {product.sellerName}
                </Link>
              </span>
            </div>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-bold">
              {formatPrice(product.finalPrice)}
            </span>
            {hasDiscount && (
              <>
                <span className="text-lg text-muted-foreground line-through">
                  {formatPrice(product.price)}
                </span>
                <span className="rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">
                  {percentOff}% OFF
                </span>
              </>
            )}
          </div>

          <p className="text-muted-foreground">{product.shortDescription}</p>

          <PurchaseActions
            item={{
              productId: product._id,
              name: product.name,
              thumbnail: product.thumbnail,
              price: product.price,
              finalPrice: product.finalPrice,
              sellerId: product.sellerId,
              sellerName: product.sellerName,
              fileType: product.fileType,
            }}
          />

          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border">
            {facts.map((f) => (
              <div key={f.label} className="bg-card p-4">
                <dt className="text-xs text-muted-foreground">{f.label}</dt>
                <dd className="mt-1 font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>

          {product.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/products?search=${encodeURIComponent(tag)}`}
                  className="rounded-full border border-border bg-card px-3 py-1 text-xs transition-colors hover:border-primary hover:text-primary"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <section className="mt-14 max-w-3xl">
        <h2 className="mb-3 text-xl font-semibold">About this product</h2>
        <p className="whitespace-pre-line leading-relaxed text-muted-foreground">
          {product.description}
        </p>
      </section>
      <div className="mt-12">
        <ReviewsSection productId={product._id} />
      </div>
    </div>
  );
}
