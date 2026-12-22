import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { requireRole } from "@/lib/require-role";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireRole("admin");
  return <DashboardShell role="admin">{children}</DashboardShell>;
}