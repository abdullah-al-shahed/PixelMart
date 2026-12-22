const API_URL = process.env.NEXT_PUBLIC_API_URL;

export class PublicApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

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
    throw new PublicApiError(
      res.status,
      `Request failed (${res.status}) for ${path}`
    );
  }
  return res.json() as Promise<T>;
}