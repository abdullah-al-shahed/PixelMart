import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { requireRole } from "@/lib/require-role";

export default async function BuyerLayout({ children }: { children: React.ReactNode }) {
  await requireRole("buyer");
  return <DashboardShell role="buyer">{children}</DashboardShell>;
}