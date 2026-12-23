"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { toast } from "sonner";
import { api, ApiClientError } from "@/lib/api";
import { Button } from "@/components/ui/button";

export function DownloadButton({
  orderId,
  productId,
}: {
  orderId: string;
  productId: string;
}) {
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    try {
      const res = await api<{ data: { url: string } }>(
        `/downloads/${orderId}/${productId}`
      );
      window.location.assign(res.data.url);
    } catch (err) {
      toast.error(
        err instanceof ApiClientError ? err.message : "Download failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button size="sm" onClick={handleClick} isDisabled={loading}>
      <Download className="size-4" />
      {loading ? "Preparing..." : "Download"}
    </Button>
  );
}