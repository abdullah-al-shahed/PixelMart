export interface Product {
  _id: string;
  name: string;
  slug: string;
  categoryName: string;
  categorySlug: string;
  sellerId: string;
  sellerName: string;
  shortDescription: string;
  description: string;
  thumbnail: string;
  previewImages: string[];
  price: number;
  discountPrice?: number;
  finalPrice: number;
  tags: string[];
  fileType: string;
  fileSize: string;
  status: "pending" | "approved" | "rejected" | "archived";
  totalSales: number;
  avgRating: number;
  reviewCount: number;
  createdAt: string;
  updatedAt: string;
  rejectionReason?: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
}

export interface Pagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ProductListResponse {
  success: boolean;
  data: Product[];
  pagination: Pagination;
}