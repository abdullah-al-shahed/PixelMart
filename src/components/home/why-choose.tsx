import { BadgeCheck, Download, ShieldCheck, Store } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/home/section-heading";

const items = [
  {
    icon: ShieldCheck,
    title: "Secure purchases",
    text: "Payments are handled by Stripe. We never see or store your card details.",
  },
  {
    icon: Download,
    title: "Instant downloads",
    text: "Your files unlock the moment payment succeeds and stay in your dashboard.",
  },
  {
    icon: Store,
    title: "Creator-friendly selling",
    text: "Sellers keep 90% of every sale and manage products and earnings from one dashboard.",
  },
  {
    icon: BadgeCheck,
    title: "Transparent product info",
    text: "Clear pricing, file types and sizes, plus reviews from verified buyers only.",
  },
];

export function WhyChoose() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <Reveal>
          <SectionHeading
            title="Why choose PixelMart"
            subtitle="A marketplace built to be fair for buyers and creators."
          />
        </Reveal>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08} className="h-full">
              <div className="h-full rounded-xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <span className="mb-4 flex size-11 items-center justify-center rounded-lg bg-accent text-primary">
                  <item.icon className="size-5" />
                </span>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}