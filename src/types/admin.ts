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
  gateway?: string;
  validatedAt?: string;
}
export interface AdminStats {
  users: { total: number; buyer: number; seller: number; admin: number };
  products: { total: number; approved: number; pending: number };
  orders: { paid: number; revenue: number; commission: number };
  reviews: number;
  pendingApplications: number;
  monthly: { label: string; value: number }[];
  topProducts: { productId: string; name: string; totalSales: number }[];
}

export interface AdminReview {
  _id: string;
  productId: string;
  productName: string;
  buyerName: string;
  rating: number;
  comment: string;
  status: "visible" | "removed";
  removedReason?: string;
  createdAt: string;
}
export type AdminCharts = {
  registrations: { month: string; count: number }[];
  categories: { name: string; count: number }[];
};

export type AdminUserDetail = {
  user: {
    _id: string;
    name: string;
    email: string;
    role: string;
    status?: string;
    image?: string | null;
    createdAt?: string;
    sellerProfile?: { displayName?: string; bio?: string };
  };
  stats: {
    orders: number;
    paidOrders: number;
    totalSpent: number;
    products: number;
    reviews: number;
  };
};