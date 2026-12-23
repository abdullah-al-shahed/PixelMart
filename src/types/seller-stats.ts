export interface SellerStats {
  totals: { gross: number; commission: number; net: number; units: number };
  monthly: { label: string; value: number }[];
  topProducts: { productId: string; name: string; units: number; net: number }[];
  products: { total: number; approved: number; pending: number; rejected: number };
}

export interface SaleRow {
  orderId: string;
  paidAt: string;
  buyerName: string;
  productId: string;
  name: string;
  amount: number;
  commission: number;
  net: number;
}

export interface SellerReview {
  _id: string;
  productId: string;
  productName: string;
  buyerName: string;
  rating: number;
  comment: string;
  createdAt: string;
}