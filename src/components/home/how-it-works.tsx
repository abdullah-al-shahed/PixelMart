import { CreditCard, FileDown, Search } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/home/section-heading";

const steps = [
  { icon: Search, title: "Find your asset", text: "Search or filter by category, price, rating and file type." },
  { icon: CreditCard, title: "Pay securely", text: "Check out with Stripe. Your purchase is confirmed in seconds." },
  { icon: FileDown, title: "Download instantly", text: "Get your files from your buyer dashboard anytime." },
];

export function HowItWorks() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <Reveal>
        <SectionHeading title="How it works" subtitle="From discovery to download in three steps." />
      </Reveal>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.1} className="h-full">
            <div className="relative h-full rounded-xl border border-border bg-card p-6">
              <span className="absolute right-5 top-4 text-5xl font-bold text-muted">
                {i + 1}
              </span>
              <span className="mb-4 flex size-11 items-center justify-center rounded-lg bg-brand-gradient text-primary-foreground">
                <s.icon className="size-5" />
              </span>
              <h3 className="font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}