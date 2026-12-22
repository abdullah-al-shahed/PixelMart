"use client";

import { useEffect, useState } from "react";
import { ExternalLink, X } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { StatusBadge } from "@/components/shared/status-badge";
import { UserAvatar } from "@/components/shared/user-avatar";
import type { SellerApplication } from "@/types/seller";

export interface ApplicationRow {
  _id: string;
  name: string;
  email: string;
  image?: string | null;
  sellerApplication: SellerApplication;
}

export function ApplicationModal({
  row,
  onClose,
  onDone,
}: {
  row: ApplicationRow;
  onClose: () => void;
  onDone: () => void;
}) {
  const app = row.sellerApplication;
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState<"approve" | "reject" | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const decide = async (decision: "approve" | "reject") => {
    if (decision === "reject" && !note.trim()) {
      toast.error("Please write a reason for rejecting");
      return;
    }
    setBusy(decision);
    try {
      await api(`/seller-applications/${row._id}`, {
        method: "PATCH",
        body: { decision, note: note.trim() },
      });
      toast.success(
        decision === "approve"
          ? "Application approved. The user is now a seller."
          : "Application rejected"
      );
      onDone();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Action failed");
      setBusy(null);
    }
  };

  const details: { label: string; value: React.ReactNode }[] = [
    { label: "Store name", value: app.storeName },
    { label: "Main category", value: app.primaryCategory },
    { label: "Contact email", value: app.contactEmail },
    {
      label: "Portfolio",
      value: app.portfolioUrl ? (
        <a
          href={app.portfolioUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-1 text-primary hover:underline"
        >
          Open link <ExternalLink className="size-3.5" />
        </a>
      ) : (
        "Not provided"
      ),
    },
    { label: "Submitted", value: formatDate(app.submittedAt) },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Seller application"
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-border bg-card p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <UserAvatar name={row.name} image={row.image} className="size-11" />
            <div>
              <p className="font-semibold">{row.name}</p>
              <p className="text-sm text-muted-foreground">{row.email}</p>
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

        <div className="mb-4 flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Status</span>
          <StatusBadge status={app.status} />
        </div>

        <dl className="space-y-3 text-sm">
          {details.map((d) => (
            <div key={d.label} className="grid grid-cols-3 gap-2">
              <dt className="text-muted-foreground">{d.label}</dt>
              <dd className="col-span-2 font-medium">{d.value}</dd>
            </div>
          ))}
          <div className="grid grid-cols-3 gap-2">
            <dt className="text-muted-foreground">Description</dt>
            <dd className="col-span-2 whitespace-pre-line">{app.storeDescription}</dd>
          </div>
          {app.status !== "pending" && (
            <>
              <div className="grid grid-cols-3 gap-2">
                <dt className="text-muted-foreground">Reviewed</dt>
                <dd className="col-span-2">
                  {app.reviewedAt ? formatDate(app.reviewedAt) : "-"}
                </dd>
              </div>
              {app.reviewNote && (
                <div className="grid grid-cols-3 gap-2">
                  <dt className="text-muted-foreground">Note</dt>
                  <dd className="col-span-2">{app.reviewNote}</dd>
                </div>
              )}
            </>
          )}
        </dl>

        {app.status === "pending" && (
          <div className="mt-6 space-y-3 border-t border-border pt-5">
            <Label htmlFor="note">Note (required if rejecting)</Label>
            <Textarea
              id="note"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Explain what the applicant should improve..."
            />
            <div className="flex gap-3">
              <Button
                className="flex-1"
                isDisabled={busy !== null}
                onClick={() => decide("approve")}
              >
                {busy === "approve" ? "Approving..." : "Approve"}
              </Button>
              <Button
                variant="destructive"
                className="flex-1"
                isDisabled={busy !== null}
                onClick={() => decide("reject")}
              >
                {busy === "reject" ? "Rejecting..." : "Reject"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}