import type { Product } from "@/types/product";
export type ApplicationStatus = "pending" | "approved" | "rejected";

export interface SellerApplication {
  storeName: string;
  storeDescription: string;
  contactEmail: string;
  portfolioUrl: string;
  primaryCategory: string;
  status: ApplicationStatus;
  submittedAt: string;
  reviewedAt?: string;
  reviewNote?: string;
}
export interface SellerProduct extends Product {
  categoryId: string;
  fileKey: string;
  rejectionReason?: string;
}
export type FeaturedSeller = {
  id: string;
  displayName: string;
  image?: string | null;
  productCount: number;
};

export type SellerPublicProfile = {
  id: string;
  displayName: string;
  bio: string | null;
  image: string | null;
  joinedAt: string | null;
  productCount: number;
  totalSales: number;
  products: Product[];
};