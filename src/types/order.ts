export interface OrderItem {
  productId: string;
  sellerId: string;
  sellerName: string;
  name: string;
  thumbnail: string;
  fileType: string;
  price: number;
  finalPrice: number;
  quantity: number;
  commission: number;
  netEarning: number;
}

export interface Order {
  _id: string;
  buyerName: string;
  buyerEmail: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  total: number;
  currency: string;
  paymentStatus: "pending" | "paid" | "failed" | "cancelled";
  orderStatus: "processing" | "completed" | "cancelled";
  paidAt?: string;
  createdAt: string;
}