export type LatestReview = {
  id: string;
  rating: number;
  comment: string;
  createdAt: string;
  reviewerName: string;
  reviewerImage?: string | null;
  productId: string;
  productTitle: string;
  productSlug?: string;
};