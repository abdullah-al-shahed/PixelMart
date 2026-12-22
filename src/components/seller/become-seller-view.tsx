"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { api, ApiClientError } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { StatusBadge } from "@/components/shared/status-badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { SellerApplication } from "@/types/seller";
import type { Category } from "@/types/product";

const selectClass =
  "h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50";

export function BecomeSellerView() {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const role = (user?.role as string | undefined) ?? "buyer";

  const [application, setApplication] = useState<SellerApplication | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const userId = user?.id;

    useEffect(() => {
    if (isPending || !userId) return;
    let cancelled = false;

    Promise.all([
      api<{ data: SellerApplication | null }>("/seller-applications/me"),
      api<{ data: Category[] }>("/categories", { auth: false }),
    ])
      .then(([app, cats]) => {
        if (cancelled) return;
        setApplication(app.data);
        setCategories(cats.data);
      })
      .catch((err) => {
        if (cancelled) return;
        toast.error(err instanceof Error ? err.message : "Could not load data");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isPending, userId, reloadKey]);


  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const body = {
      storeName: String(form.get("storeName") ?? "").trim(),
      storeDescription: String(form.get("storeDescription") ?? "").trim(),
      contactEmail: String(form.get("contactEmail") ?? "").trim(),
      portfolioUrl: String(form.get("portfolioUrl") ?? "").trim(),
      primaryCategory: String(form.get("primaryCategory") ?? "").trim(),
    };

    if (body.storeName.length < 3) {
      toast.error("Store name must be at least 3 characters");
      return;
    }
    if (body.storeDescription.length < 20) {
      toast.error("Please describe your store in at least 20 characters");
      return;
    }
    if (!body.primaryCategory) {
      toast.error("Please choose your main product category");
      return;
    }

    setSubmitting(true);
    try {
      await api("/seller-applications", { method: "POST", body });
      toast.success("Application submitted. We will review it soon.");
            setReloadKey((k) => k + 1);
    } catch (err) {
      toast.error(
        err instanceof ApiClientError ? err.message : "Submission failed"
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (isPending || (user && loading)) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="h-72 animate-pulse rounded-xl bg-muted" />
      </div>
    );
  }

  const shell = (children: React.ReactNode) => (
    <div className="mx-auto max-w-2xl px-4 py-12">{children}</div>
  );

  if (role === "admin") {
    return shell(
      <Card>
        <CardHeader>
          <CardTitle>Admin account</CardTitle>
          <CardDescription>
            Admins manage the marketplace and cannot become sellers.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  if (role === "seller" || application?.status === "approved") {
    return shell(
      <Card>
        <CardHeader className="items-center text-center">
          <CheckCircle2 className="size-10 text-chart-5" />
          <CardTitle>You are a seller</CardTitle>
          <CardDescription>
            Your application is approved. Start adding products from your dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
          <Link
            href="/dashboard/seller"
            className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-xs transition-colors hover:bg-primary/90"
          >
            Go to Seller Dashboard
          </Link>
        </CardContent>
      </Card>
    );
  }

  if (application?.status === "pending") {
    return shell(
      <Card>
        <CardHeader className="items-center text-center">
          <Clock className="size-10 text-primary" />
          <CardTitle>Application under review</CardTitle>
          <CardDescription>
            You applied for <strong>{application.storeName}</strong> on{" "}
            {formatDate(application.submittedAt)}. You will get seller access
            as soon as an admin approves it.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
          <StatusBadge status="pending" />
        </CardContent>
      </Card>
    );
  }

  return shell(
    <div className="space-y-6">
      {application?.status === "rejected" && (
        <div className="flex gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4">
          <ShieldAlert className="mt-0.5 size-5 shrink-0 text-destructive" />
          <div className="text-sm">
            <p className="font-medium">Your previous application was rejected</p>
            {application.reviewNote && (
              <p className="mt-1 text-muted-foreground">
                Reason: {application.reviewNote}
              </p>
            )}
            <p className="mt-1 text-muted-foreground">
              You can improve it and apply again below.
            </p>
          </div>
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Become a seller</CardTitle>
          <CardDescription>
            Tell us about your store. An admin will review your application.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="storeName">Store name</Label>
              <Input id="storeName" name="storeName" maxLength={60} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="storeDescription">Store description</Label>
              <Textarea
                id="storeDescription"
                name="storeDescription"
                rows={4}
                maxLength={500}
                placeholder="What do you create and who is it for?"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="primaryCategory">Main product category</Label>
              <select
                id="primaryCategory"
                name="primaryCategory"
                className={selectClass}
                defaultValue=""
              >
                <option value="" disabled>
                  Select a category
                </option>
                {categories.map((c) => (
                  <option key={c._id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="contactEmail">Contact email</Label>
              <Input
                id="contactEmail"
                name="contactEmail"
                type="email"
                defaultValue={user?.email}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="portfolioUrl">Portfolio link (optional)</Label>
              <Input
                id="portfolioUrl"
                name="portfolioUrl"
                placeholder="https://..."
              />
            </div>
            <Button type="submit" className="w-full" isDisabled={submitting}>
              {submitting ? "Submitting..." : "Submit application"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}