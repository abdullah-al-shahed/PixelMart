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