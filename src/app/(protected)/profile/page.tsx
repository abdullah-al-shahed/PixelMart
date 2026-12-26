import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export default async function ProfileRedirectPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login?redirect=/profile");

  const role = (session.user as { role?: string }).role ?? "buyer";
  redirect(`/dashboard/${role}/profile`);
}