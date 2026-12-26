import type { Metadata } from "next";
import { ProfileForm } from "@/components/profile/profile-form";
import { SellerPublicLink } from "@/components/seller/seller-public-link";
export const metadata: Metadata = { title: "Profile | PixelMart" };

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">Profile</h1>
      <ProfileForm />
      <SellerPublicLink />
    </div>
  );
}