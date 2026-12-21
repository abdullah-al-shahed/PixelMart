const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function publicGet<T>(
  path: string,
  params?: Record<string, string | undefined>
): Promise<T> {
  const query = new URLSearchParams();
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value) query.set(key, value);
  });
  const qs = query.toString();

  const res = await fetch(`${API_URL}${path}${qs ? `?${qs}` : ""}`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Request failed (${res.status}) for ${path}`);
  }
  return res.json() as Promise<T>;
}