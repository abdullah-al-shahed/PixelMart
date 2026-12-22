import Link from "next/link";
import { Reveal } from "@/components/shared/reveal";

export function BecomeSellerCta() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20">
      <Reveal>
        <div className="rounded-2xl bg-brand-gradient px-6 py-14 text-center text-primary-foreground sm:px-12">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Turn your creations into income
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/85">
            Apply to become a seller, upload your digital products and keep 90%
            of every sale.
          </p>
          <Link
            href="/become-seller"
            className="mt-7 inline-flex h-11 items-center justify-center rounded-md bg-background px-6 text-sm font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
          >
            Become a Seller
          </Link>
        </div>
      </Reveal>
    </section>
  );
}