"use client";

import { useState } from "react";
import { Inbox } from "lucide-react";
import { useApi } from "@/hooks/use-api";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/status-badge";
import { UserAvatar } from "@/components/shared/user-avatar";
import {
  ApplicationModal,
  type ApplicationRow,
} from "@/components/admin/application-modal";
import type { Pagination } from "@/types/product";
import type { ApplicationStatus } from "@/types/seller";

interface ListResponse {
  data: ApplicationRow[];
  counts: Record<ApplicationStatus, number>;
  pagination: Pagination;
}

const TABS: { value: string; label: string }[] = [
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
  { value: "", label: "All" },
];

export function SellerApplicationsView() {
  const [tab, setTab] = useState("pending");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<ApplicationRow | null>(null);

  const query = new URLSearchParams({ page: String(page), limit: "8" });
  if (tab) query.set("status", tab);

  const { data, error, loading, reload } = useApi<ListResponse>(
    `/seller-applications?${query.toString()}`
  );

  const counts = data?.counts;
  const countFor = (value: string) =>
    !counts
      ? undefined
      : value === ""
        ? counts.pending + counts.approved + counts.rejected
        : counts[value as ApplicationStatus];

  const changeTab = (value: string) => {
    setTab(value);
    setPage(1);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.label}
            type="button"
            onClick={() => changeTab(t.value)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
              tab === t.value
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:text-foreground"
            )}
          >
            {t.label}
            {countFor(t.value) !== undefined && (
              <span className="ml-1.5 opacity-80">({countFor(t.value)})</span>
            )}
          </button>
        ))}
      </div>

      {error && (
        <div className="flex items-center justify-between rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm">
          <span>{error}</span>
          <Button size="sm" variant="outline" onClick={reload}>
            Retry
          </Button>
        </div>
      )}

      <div
        className={cn(
          "overflow-hidden rounded-xl border border-border bg-card transition-opacity",
          loading && "opacity-60"
        )}
      >
        {!data ? (
          <div className="space-y-3 p-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-12 animate-pulse rounded-md bg-muted" />
            ))}
          </div>
        ) : data.data.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-14 text-center">
            <span className="mb-3 flex size-12 items-center justify-center rounded-full bg-accent text-primary">
              <Inbox className="size-6" />
            </span>
            <p className="font-medium">No applications here</p>
            <p className="text-sm text-muted-foreground">
              Applications in this category will show up here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="border-b border-border bg-muted/50 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-medium">Applicant</th>
                  <th className="px-4 py-3 font-medium">Store</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Submitted</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 text-right font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {data.data.map((row) => (
                  <tr key={row._id} className="hover:bg-muted/30">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <UserAvatar name={row.name} image={row.image} />
                        <div>
                          <p className="font-medium">{row.name}</p>
                          <p className="text-xs text-muted-foreground">{row.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-medium">
                      {row.sellerApplication.storeName}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {row.sellerApplication.primaryCategory}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {formatDate(row.sellerApplication.submittedAt)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={row.sellerApplication.status} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button
                        size="sm"
                        variant={
                          row.sellerApplication.status === "pending"
                            ? "default"
                            : "outline"
                        }
                        onClick={() => setSelected(row)}
                      >
                        {row.sellerApplication.status === "pending" ? "Review" : "View"}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {data && data.pagination.totalPages > 1 && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            Page {data.pagination.page} of {data.pagination.totalPages}
          </span>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              isDisabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Previous
            </Button>
            <Button
              size="sm"
              variant="outline"
              isDisabled={page >= data.pagination.totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      )}

      {selected && (
        <ApplicationModal
          row={selected}
          onClose={() => setSelected(null)}
          onDone={() => {
            setSelected(null);
            reload();
          }}
        />
      )}
    </div>
  );
}