export interface Review {
  _id: string;
  buyerName: string;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt: string;
}

export interface ReviewStatus {
  canReview: boolean;
  myReview: Review | null;
}