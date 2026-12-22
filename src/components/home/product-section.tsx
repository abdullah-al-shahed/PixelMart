import { ProductCard } from "@/components/products/product-card";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/home/section-heading";
import { homeGrid } from "@/lib/grid";
import type { Product } from "@/types/product";

export function ProductSection({
  title,
  subtitle,
  products,
  href,
}: {
  title: string;
  subtitle: string;
  products: Product[];
  href: string;
}) {
  if (products.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <Reveal>
        <SectionHeading title={title} subtitle={subtitle} href={href} />
      </Reveal>
      <div className={homeGrid}>
        {products.slice(0, 6).map((p, i) => (
          <Reveal key={p._id} delay={(i % 3) * 0.08} className="h-full">
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}