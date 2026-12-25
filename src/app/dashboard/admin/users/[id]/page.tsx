import Link from "next/link";
import { AdminUserDetailView } from "@/components/admin/admin-user-detail-view";

export default async function AdminUserDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div className="space-y-6">
      <div>
        <Link href="/dashboard/admin/users" className="text-sm text-muted-foreground hover:text-primary">
          ← Back to users
        </Link>
        <h1 className="mt-1 text-2xl font-bold tracking-tight">User details</h1>
      </div>
      <AdminUserDetailView id={id} />
    </div>
  );
}