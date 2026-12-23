"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ExternalLink, X } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { formatDate, formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { StatusBadge } from "@/components/shared/status-badge";
import type { SellerProduct } from "@/types/seller";

export type AdminProduct = Omit<SellerProduct, "fileKey">;

type Action = "approved" | "rejected" | "archived";

export function ProductReviewModal({
  product,
  onClose,
  onDone,
}: {
  product: AdminProduct;
  onClose: () => void;
  onDone: () => void;
}) {
  const [rejecting, setRejecting] = useState(false);
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !confirmDelete) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, confirmDelete]);

  const setStatus = async (status: Action) => {
    if (status === "rejected" && reason.trim().length < 5) {
      toast.error("Please write a rejection reason (at least 5 characters)");
      return;
    }
    setBusy(true);
    try {
      await api(`/admin/products/${product._id}/status`, {
        method: "PATCH",
        body: { status, reason: reason.trim() },
      });
      toast.success(
        status === "approved"
          ? "Product approved and now live"
          : status === "rejected"
            ? "Product rejected"
            : "Product archived"
      );
      onDone();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Action failed");
      setBusy(false);
    }
  };

  const remove = async () => {
    setBusy(true);
    try {
      await api(`/admin/products/${product._id}`, { method: "DELETE" });
      toast.success("Product deleted");
      onDone();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not delete");
      setBusy(false);
      setConfirmDelete(false);
    }
  };

  const hasDiscount =
    product.discountPrice !== undefined && product.discountPrice < product.price;

  const rows: { label: string; value: React.ReactNode }[] = [
    { label: "Seller", value: product.sellerName },
    { label: "Category", value: product.categoryName },
    {
      label: "Price",
      value: (
        <>
          {formatPrice(product.finalPrice)}
          {hasDiscount && (
            <span className="ml-2 text-muted-foreground line-through">
              {formatPrice(product.price)}
            </span>
          )}
        </>
      ),
    },
    { label: "File", value: `${product.fileType} · ${product.fileSize}` },
    { label: "Tags", value: product.tags.join(", ") },
    { label: "Submitted", value: formatDate(product.createdAt) },
    { label: "Last updated", value: formatDate(product.updatedAt) },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Review product"
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-border bg-card p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">{product.name}</h2>
            <div className="mt-1.5">
              <StatusBadge status={product.status} />
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-md p-1.5 hover:bg-accent"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
          {[product.thumbnail, ...product.previewImages].map((src) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt=""
              className="h-24 w-32 shrink-0 rounded-md border border-border object-cover"
            />
          ))}
        </div>

        <dl className="space-y-2 text-sm">
          {rows.map((r) => (
            <div key={r.label} className="grid grid-cols-3 gap-2">
              <dt className="text-muted-foreground">{r.label}</dt>
              <dd className="col-span-2 font-medium">{r.value}</dd>
            </div>
          ))}
          <div className="grid grid-cols-3 gap-2">
            <dt className="text-muted-foreground">Short description</dt>
            <dd className="col-span-2">{product.shortDescription}</dd>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <dt className="text-muted-foreground">Description</dt>
            <dd className="col-span-2 whitespace-pre-line">{product.description}</dd>
          </div>
          {product.status === "rejected" && product.rejectionReason && (
            <div className="grid grid-cols-3 gap-2">
              <dt className="text-muted-foreground">Rejection reason</dt>
              <dd className="col-span-2 text-destructive">{product.rejectionReason}</dd>
            </div>
          )}
        </dl>

        {product.status === "approved" && (
          <Link
            href={`/products/${product._id}`}
            target="_blank"
            className="mt-4 inline-flex items-center gap-1 text-sm text-primary hover:underline"
          >
            Open public page <ExternalLink className="size-3.5" />
          </Link>
        )}

        <div className="mt-6 space-y-4 border-t border-border pt-5">
          {rejecting && (
            <div className="space-y-2">
              <Label htmlFor="reason">Rejection reason (shown to the seller)</Label>
              <Textarea
                id="reason"
                rows={3}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Explain what needs to be fixed..."
                autoFocus
              />
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            {product.status !== "approved" && !rejecting && (
              <Button isDisabled={busy} onClick={() => setStatus("approved")}>
                Approve
              </Button>
            )}

            {product.status !== "rejected" &&
              (rejecting ? (
                <>
                  <Button
                    variant="destructive"
                    isDisabled={busy}
                    onClick={() => setStatus("rejected")}
                  >
                    Confirm rejection
                  </Button>
                  <Button
                    variant="outline"
                    isDisabled={busy}
                    onClick={() => setRejecting(false)}
                  >
                    Back
                  </Button>
                </>
              ) : (
                <Button
                  variant="outline"
                  isDisabled={busy}
                  onClick={() => setRejecting(true)}
                >
                  Reject
                </Button>
              ))}

            {product.status !== "archived" && !rejecting && (
              <Button
                variant="outline"
                isDisabled={busy}
                onClick={() => setStatus("archived")}
              >
                Archive
              </Button>
            )}

            {!rejecting && (
              <Button
                variant="ghost"
                className="ml-auto text-destructive hover:text-destructive"
                isDisabled={busy}
                onClick={() => setConfirmDelete(true)}
              >
                Delete
              </Button>
            )}
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmDelete}
        title="Delete this product permanently?"
        description="This removes the product from the database. This cannot be undone. To hide it instead, use Archive."
        confirmLabel="Delete"
        destructive
        busy={busy}
        onConfirm={remove}
        onCancel={() => setConfirmDelete(false)}
      />
    </div>
  );
}