"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  BookOpen,
  Code2,
  Globe,
  Image as ImageIcon,
  LayoutTemplate,
  Presentation,
  Sparkles,
} from "lucide-react";
import { SearchBox } from "@/components/shared/search-box";
import { linkOutline, linkPrimary } from "@/lib/button-styles";

const assets = [
  {
    label: "Website Templates",
    slug: "website-templates",
    icon: Globe,
    tone: "bg-chart-1/10 text-chart-1",
  },
  {
    label: "UI Kits",
    slug: "ui-kits",
    icon: LayoutTemplate,
    tone: "bg-chart-2/15 text-chart-2",
  },
  {
    label: "Source Code",
    slug: "source-code",
    icon: Code2,
    tone: "bg-chart-5/15 text-chart-5",
  },
  {
    label: "Graphics",
    slug: "graphics",
    icon: ImageIcon,
    tone: "bg-chart-3/15 text-chart-3",
  },
  {
    label: "E-books",
    slug: "e-books",
    icon: BookOpen,
    tone: "bg-chart-4/20 text-chart-4",
  },
  {
    label: "Presentations",
    slug: "presentation-templates",
    icon: Presentation,
    tone: "bg-chart-1/10 text-chart-1",
  },
];

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 size-[640px] -translate-x-1/2 rounded-full bg-brand-gradient opacity-10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 lg:grid-cols-2 lg:py-24">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-6"
        >
          <span className="inline-flex items-center rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-primary">
            Digital assets from independent creators
          </span>
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Discover digital assets that{" "}
            <span className="bg-brand-gradient bg-clip-text text-transparent">
              power your next project
            </span>
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground">
            Buy website templates, UI kits, source code, graphics and e-books
            from verified creators, and download instantly after purchase.
          </p>

          <SearchBox className="max-w-xl" />
          <a
            href="#ai-recommend"
            className="mt-4 inline-flex items-center gap-1.5 text-base font-medium text-primary hover:underline"
          >
            <Sparkles className="size-4" />
            Not sure what to buy? Ask our AI assistant
          </a>

          <div className="flex flex-wrap gap-3">
            <Link href="/products" className={linkPrimary}>
              Explore Products
            </Link>
            <Link href="/become-seller" className={linkOutline}>
              Start Selling
            </Link>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {assets.map((a, i) => (
            <motion.div
              key={a.slug}
              initial={reduce ? false : { opacity: 0, scale: 0.9 }}
              animate={
                reduce
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 1, scale: 1, y: [0, -8, 0] }
              }
              transition={{
                opacity: { duration: 0.5, delay: 0.15 * i },
                scale: { duration: 0.5, delay: 0.15 * i },
                y: {
                  duration: 5 + (i % 3),
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.15 * i,
                },
              }}
              whileHover={{ scale: 1.05 }}
            >
              <Link
                href={`/products?category=${a.slug}`}
                className="flex aspect-square flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card p-4 text-center shadow-sm transition-shadow hover:shadow-lg"
              >
                <span
                  className={`flex size-12 items-center justify-center rounded-xl ${a.tone}`}
                >
                  <a.icon className="size-6" />
                </span>
                <span className="text-sm font-medium">{a.label}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
