"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { api, ApiClientError } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";

interface Rec {
  _id: string;
  name: string;
  thumbnail: string;
  price: number;
  finalPrice: number;
  avgRating: number;
  reviewCount: number;
  categoryName: string;
  reason: string;
}

const IDEAS = [
  "A clean UI kit for a mobile app",
  "Landing page template for a startup",
  "Icon pack under $20",
];

export function AiRecommend() {
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [items, setItems] = useState<Rec[] | null>(null);

  const ask = async (text: string) => {
    const value = text.trim();
    if (value.length < 3) return;
    setLoading(true);
    setError(null);
    try {
      const res = await api<{ data: { items: Rec[]; answer: string } }>(
        "/ai/recommend",
        {
          method: "POST",
          body: { prompt: value },
          auth: false,
        },
      );
      setItems(res.data.items);
      setAnswer(res.data.answer ?? "");
    } catch (err) {
      setError(
        err instanceof ApiClientError ? err.message : "Something went wrong",
      );
      setItems(null);
      setAnswer("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-recommend" className="scroll-mt-20 py-16">
      <div className="mx-auto max-w-5xl px-4">
        <div className="rounded-3xl border border-primary/20 bg-linear-to-br from-primary/10 via-accent/60 to-background p-6 sm:p-10">
          <div className="mx-auto max-w-2xl text-center">
            <span className="mx-auto mb-3 inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
              <Sparkles className="size-3.5" />
              AI Assistant
            </span>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Not sure what you need?
            </h2>
            <p className="mt-2 text-muted-foreground">
              Describe your project and our AI assistant will pick products from
              the marketplace for you.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(prompt);
              }}
              className="mt-6 flex flex-col gap-3 sm:flex-row"
            >
              <input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                maxLength={300}
                placeholder="e.g. a dashboard template for my SaaS"
                aria-label="Describe what you are looking for"
                className="h-12 flex-1 rounded-lg border border-input bg-background px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              <Button
                type="submit"
                size="lg"
                isDisabled={loading || prompt.trim().length < 3}
              >
                {loading ? "Thinking..." : "Recommend"}
              </Button>
            </form>

            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {IDEAS.map((idea) => (
                <button
                  key={idea}
                  type="button"
                  disabled={loading}
                  onClick={() => {
                    setPrompt(idea);
                    ask(idea);
                  }}
                  className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
                >
                  {idea}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8" aria-live="polite">
            {loading && (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-64 animate-pulse rounded-xl bg-muted"
                  />
                ))}
              </div>
            )}

            {!loading && error && (
              <div className="mx-auto max-w-md rounded-xl border border-border bg-card p-6 text-center">
                <p className="text-destructive">{error}</p>
                <Button
                  className="mt-4"
                  variant="outline"
                  onClick={() => ask(prompt)}
                >
                  Try again
                </Button>
              </div>
            )}

            {!loading && !error && items && answer && (
              <p className="mx-auto mb-6 max-w-2xl rounded-xl border border-border bg-card p-4 text-center text-sm">
                {answer}
              </p>
            )}

            {!loading && !error && items && items.length === 0 && !answer && (
              <p className="text-center text-muted-foreground">
                We could not find a good match. Try describing it a little
                differently.
              </p>
            )}

            {!loading && !error && items && items.length > 0 && (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {items.map((p) => (
                  <Link
                    key={p._id}
                    href={`/products/${p._id}`}
                    className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-md"
                  >
                    <div className="relative aspect-4/3 bg-muted">
                      <Image
                        src={p.thumbnail}
                        alt={p.name}
                        fill
                        sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-2 p-4">
                      <p className="text-xs text-muted-foreground">
                        {p.categoryName}
                      </p>
                      <p className="line-clamp-1 font-semibold group-hover:text-primary">
                        {p.name}
                      </p>
                      <p className="line-clamp-3 text-sm text-muted-foreground">
                        {p.reason}
                      </p>
                      <div className="mt-auto flex items-center justify-between pt-2 text-sm">
                        <span className="font-bold">
                          {formatPrice(p.finalPrice)}
                        </span>
                        <span className="text-muted-foreground">
                          ★ {p.avgRating.toFixed(1)} ({p.reviewCount})
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}