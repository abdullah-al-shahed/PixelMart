import { api } from "@/lib/api";
import { supabase } from "@/lib/supabase";

interface SignResponse {
  data: { bucket: string; path: string; token: string; publicUrl?: string };
}

export async function uploadFile(kind: "image" | "file", file: File) {
  const res = await api<SignResponse>("/uploads/sign", {
    method: "POST",
    body: { kind, filename: file.name, size: file.size },
  });
  const { bucket, path, token, publicUrl } = res.data;

  const { error } = await supabase.storage
    .from(bucket)
    .uploadToSignedUrl(path, token, file);
  if (error) throw new Error(error.message || "Upload failed");

  return { path, publicUrl };
}