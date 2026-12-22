import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { linkOutline, linkPrimary } from "@/lib/button-styles";

export const metadata: Metadata = { title: "Access denied | PixelMart" };

export default function UnauthorizedPage() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <span className="mb-5 flex size-16 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <ShieldAlert className="size-8" />
      </span>
      <h1 className="text-2xl font-bold">You do not have access to this page</h1>
      <p className="mt-2 text-muted-foreground">
        This area is for a different account type, or your account is not
        allowed to use it. If you want to sell products, apply to become a
        seller first.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/" className={linkPrimary}>Go Home</Link>
        <Link href="/become-seller" className={linkOutline}>Become a Seller</Link>
      </div>
    </div>
  );
}