import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { requireRole } from "@/lib/require-role";

export default async function SellerLayout({ children }: { children: React.ReactNode }) {
  await requireRole("seller");
  return <DashboardShell role="seller">{children}</DashboardShell>;
}