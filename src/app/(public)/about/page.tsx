import type { Metadata } from "next";
import Link from "next/link";
import { ProsePage } from "@/components/layout/prose-page";
import { linkOutline, linkPrimary } from "@/lib/button-styles";

export const metadata: Metadata = {
  title: "About | PixelMart",
  description: "PixelMart is a marketplace where creators sell digital products.",
};

export default function AboutPage() {
  return (
    <ProsePage
      title="About PixelMart"
      intro="A marketplace where creators sell digital products and buyers get them instantly."
    >
      <section>
        <h2>Our mission</h2>
        <p>
          Great design and code should be easy to find and fair to sell. PixelMart
          gives independent creators a simple place to publish UI kits, templates,
          icons and more, and gives buyers a trusted way to get them.
        </p>
      </section>
      <section>
        <h2>How it works</h2>
        <ul>
          <li>Creators apply to become a seller and, once approved, upload products.</li>
          <li>Every product is reviewed by our team before it goes live.</li>
          <li>Buyers pay securely with Stripe and download their files right away.</li>
          <li>Buyers who purchased a product can leave an honest review.</li>
        </ul>
      </section>
      <section>
        <h2>Fair for creators</h2>
        <p>
          Sellers keep 90% of every sale. The remaining 10% covers payments,
          hosting and review of every product.
        </p>
      </section>
      <div className="flex flex-wrap gap-3">
        <Link href="/products" className={linkPrimary}>Explore products</Link>
        <Link href="/become-seller" className={linkOutline}>Become a seller</Link>
      </div>
    </ProsePage>
  );
}