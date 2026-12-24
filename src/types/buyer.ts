export interface BuyerStats {
  totals: { orders: number; spent: number; products: number; reviews: number };
  monthly: { label: string; value: number }[];
  recent: { _id: string; total: number; paidAt: string; names: string[] }[];
}

export interface MyReview {
  _id: string;
  productId: string;
  productName: string;
  rating: number;
  comment: string;
  status: "visible" | "removed";
  createdAt: string;
}