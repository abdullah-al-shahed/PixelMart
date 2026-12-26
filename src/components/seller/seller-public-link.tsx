"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";

export function SellerPublicLink() {
  const { data } = authClient.useSession();
  if (!data?.user?.id) return null;

  return (
    <Link
      href={`/sellers/${data.user.id}`}
      className="text-sm font-medium text-primary hover:underline"
    >
      View my public profile and listings
    </Link>
  );
}