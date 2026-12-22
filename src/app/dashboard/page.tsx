import { redirect } from "next/navigation";
import { getSession } from "@/lib/require-role";

export default async function DashboardIndex() {
  const session = await getSession();
  if (!session) redirect("/login");
  redirect(`/dashboard/${(session.user.role as string | undefined) ?? "buyer"}`);
}