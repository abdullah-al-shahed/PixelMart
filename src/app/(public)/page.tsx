import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";

export const metadata: Metadata = {
  title: "PixelMart | Digital Assets Marketplace",
  description:
    "Discover and buy website templates, UI kits, source code, graphics and e-books from independent creators.",
};

export default function HomePage() {
  return <Hero />;
}