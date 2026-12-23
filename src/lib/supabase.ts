import { createClient } from "@supabase/supabase-js";

const url = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "")
  .trim()
  .replace(/\/(rest|storage|auth)\/v1.*$/, "")
  .replace(/\/+$/, "");

export const supabase = createClient(
  url,
  (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "").trim(),
  { auth: { persistSession: false, autoRefreshToken: false } }
);