import {
  BarChart3,
  Boxes,
  CreditCard,
  LayoutDashboard,
  MessageSquare,
  Package,
  PlusCircle,
  Receipt,
  ReceiptText,
  ShoppingBag,
  Star,
  Store,
  Tags,
  User,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { Role } from "@/lib/require-role";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const dashboardNav: Record<Role, NavItem[]> = {
  buyer: [
    { label: "Overview", href: "/dashboard/buyer", icon: LayoutDashboard },
    {
      label: "My Purchases",
      href: "/dashboard/buyer/purchases",
      icon: ShoppingBag,
    },
    { label: "My Reviews", href: "/dashboard/buyer/reviews", icon: Star },
    { label: "Profile", href: "/dashboard/buyer/profile", icon: User },
  ],
  seller: [
    { label: "Overview", href: "/dashboard/seller", icon: LayoutDashboard },
    { label: "My Products", href: "/dashboard/seller/products", icon: Package },
    {
      label: "Add Product",
      href: "/dashboard/seller/products/add",
      icon: PlusCircle,
    },
    { label: "Sales", href: "/dashboard/seller/sales", icon: BarChart3 },
    { label: "Earnings", href: "/dashboard/seller/earnings", icon: Wallet },
    { label: "Reviews", href: "/dashboard/seller/reviews", icon: Star },
    { label: "Profile", href: "/dashboard/seller/profile", icon: User },
  ],
  admin: [
    { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
    { label: "Users", href: "/dashboard/admin/users", icon: Users },
    {
      label: "Seller Applications",
      href: "/dashboard/admin/sellers",
      icon: Store,
    },
    { label: "Products", href: "/dashboard/admin/products", icon: Boxes },
    { label: "Categories", href: "/dashboard/admin/categories", icon: Tags },
    { label: "Orders", href: "/dashboard/admin/orders", icon: Receipt },
    { label: "Payments", href: "/dashboard/admin/payments", icon: CreditCard },
    { label: "Reviews", href: "/dashboard/admin/reviews", icon: Star },
    { href: "/dashboard/admin/users", label: "Users", icon: Users },
    { href: "/dashboard/admin/orders", label: "Orders", icon: ReceiptText },
    { href: "/dashboard/admin/payments", label: "Payments", icon: CreditCard },
    { href: "/dashboard/admin/categories", label: "Categories", icon: Tags },
    { href: "/dashboard/admin/reviews", label: "Reviews", icon: MessageSquare },

    { href: "/dashboard/admin/categories", label: "Categories", icon: Tags },
    { href: "/dashboard/admin/reviews", label: "Reviews", icon: MessageSquare },
  
  ],
};
