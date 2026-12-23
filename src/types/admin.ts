export interface PageMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface Paged<T> {
  data: T[];
  pagination: PageMeta;
}

export interface AdminUser {
  _id: string;
  name: string;
  email: string;
  role: "buyer" | "seller" | "admin";
  status?: string;
  createdAt?: string;
}

export interface PaymentInfo {
  transactionId?: string;
  orderId?: string;
  amount?: number;
  currency?: string;
  status?: string;
  method?: string;
  buyerEmail?: string;
  paidAt?: string;
  createdAt?: string;
}