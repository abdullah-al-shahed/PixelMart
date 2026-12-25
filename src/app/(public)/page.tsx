import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { ProductSection } from "@/components/home/product-section";
import { WhyChoose } from "@/components/home/why-choose";
import { HowItWorks } from "@/components/home/how-it-works";
import { BecomeSellerCta } from "@/components/home/become-seller-cta";
import { publicGet } from "@/lib/public-api";
import type { Product } from "@/types/product";
import { AiRecommend } from "@/components/home/ai-recommend";
import { FeaturedCreators } from "@/components/home/featured-creators";
import { CustomerReviews } from "@/components/home/customer-reviews";

export const metadata: Metadata = {
  title: "PixelMart | Digital Assets Marketplace",
  description:
    "Discover and buy website templates, UI kits, source code, graphics and e-books from independent creators.",
};

export default async function HomePage() {
  const [featured, trending] = await Promise.all([
    publicGet<{ data: Product[] }>("/products/featured"),
    publicGet<{ data: Product[] }>("/products/trending"),
  ]);

  return (
    <>
      <Hero />
      <ProductSection
        title="Featured products"
        subtitle="Top-rated picks from our creators."
        products={featured.data}
        href="/products"
      />
      <AiRecommend />
      <FeaturedCreators />
      <CustomerReviews />
      <ProductSection
        title="Trending now"
        subtitle="What buyers are downloading the most."
        products={trending.data}
        href="/products?sort=popular"
      />
      <WhyChoose />
      
      <HowItWorks />
      <BecomeSellerCta />
    </>
  );
}