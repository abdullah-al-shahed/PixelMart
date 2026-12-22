"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

interface Result<T> {
  path: string | null;
  data: T | null;
  error: string | null;
}

export function useApi<T>(path: string | null) {
  const [result, setResult] = useState<Result<T>>({
    path: null,
    data: null,
    error: null,
  });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!path) return;
    let cancelled = false;

    api<T>(path)
      .then((data) => {
        if (!cancelled) setResult({ path, data, error: null });
      })
      .catch((err) => {
        if (cancelled) return;
        setResult((prev) => ({
          path,
          data: prev.data,
          error: err instanceof Error ? err.message : "Request failed",
        }));
      });

    return () => {
      cancelled = true;
    };
  }, [path, reloadKey]);

  return {
    data: result.data,
    error: result.path === path ? result.error : null,
    loading: path !== null && result.path !== path,
    reload: () => setReloadKey((k) => k + 1),
  };
}