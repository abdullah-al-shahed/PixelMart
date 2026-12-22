import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export type Role = "buyer" | "seller" | "admin";

export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

export async function requireRole(role: Role) {
  const session = await getSession();

  if (!session) redirect("/login");

  const userRole = (session.user.role as string | undefined) ?? "buyer";
  const status = (session.user.status as string | undefined) ?? "active";

  if (status === "blocked" || userRole !== role) {
    redirect("/unauthorized");
  }
  return session;
}