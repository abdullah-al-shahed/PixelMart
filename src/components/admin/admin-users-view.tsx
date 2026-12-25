"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Search } from "lucide-react";
import { api, ApiClientError } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { formatDate } from "@/lib/format";
import { useApi } from "@/hooks/use-api";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { Button } from "@/components/ui/button";
import { PaymentBadge } from "@/components/buyer/payment-badge";
import { AdminPager } from "@/components/admin/admin-pager";
import type { AdminUser, Paged } from "@/types/admin";
import Link from "next/link";
import { linkOutlineSm } from "@/lib/button-styles";

const selectCls =
  "h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function AdminUsersView() {
  const { data: session } = authClient.useSession();
  const myId = session?.user?.id;

  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const q = useDebouncedValue(search);

  const params = new URLSearchParams({ page: String(page), limit: "10" });
  if (q) params.set("search", q);
  if (role) params.set("role", role);
  if (status) params.set("status", status);

  const { data, error, reload } = useApi<Paged<AdminUser>>(
    `/admin/users?${params}`,
  );

  const update = async (
    user: AdminUser,
    patch: { role?: string; status?: string },
  ) => {
    if (patch.status === "blocked" && !window.confirm(`Block ${user.email}?`))
      return;
    try {
      await api(`/admin/users/${user._id}`, { method: "PATCH", body: patch });
      toast.success("User updated");
      reload();
    } catch (err) {
      toast.error(
        err instanceof ApiClientError ? err.message : "Update failed",
      );
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <div className="relative min-w-56 flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search name or email"
            className={`${selectCls} w-full pl-9`}
          />
        </div>
        <select
          value={role}
          onChange={(e) => {
            setRole(e.target.value);
            setPage(1);
          }}
          className={selectCls}
          aria-label="Filter by role"
        >
          <option value="">All roles</option>
          <option value="buyer">Buyer</option>
          <option value="seller">Seller</option>
          <option value="admin">Admin</option>
        </select>
        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
          className={selectCls}
          aria-label="Filter by status"
        >
          <option value="">All statuses</option>
          <option value="active">Active</option>
          <option value="blocked">Blocked</option>
        </select>
      </div>

      {error ? (
        <div className="rounded-xl border border-border bg-card p-8 text-center">
          <p className="text-destructive">{error}</p>
          <Button className="mt-4" onClick={reload}>
            Try again
          </Button>
        </div>
      ) : !data ? (
        <div className="h-64 animate-pulse rounded-xl bg-muted" />
      ) : data.data.length === 0 ? (
        <p className="rounded-xl border border-border bg-card p-10 text-center text-muted-foreground">
          No users match your filters.
        </p>
      ) : (
        <>
          <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="border-b border-border bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-medium">User</th>
                  <th className="px-4 py-3 font-medium">Role</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Joined</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {data.data.map((u) => {
                  const isMe = u._id === myId;
                  const blocked = u.status === "blocked";
                  return (
                    <tr key={u._id}>
                      <td className="px-4 py-3">
                        <p className="font-medium">
                          {u.name}{" "}
                          {isMe && (
                            <span className="text-xs text-muted-foreground">
                              (you)
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {u.email}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={u.role}
                          disabled={isMe}
                          onChange={(e) => update(u, { role: e.target.value })}
                          className={`${selectCls} h-9`}
                          aria-label={`Role for ${u.email}`}
                        >
                          <option value="buyer">Buyer</option>
                          <option value="seller">Seller</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <PaymentBadge value={blocked ? "blocked" : "active"} />
                      </td>
                      <td className="px-4 py-3">
                        {u.createdAt ? formatDate(u.createdAt) : "-"}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <Link
                            href={`/dashboard/admin/users/${u._id}`}
                            className={linkOutlineSm}
                          >
                            View Details
                          </Link>
                          <Button
                            size="sm"
                            variant="outline"
                            isDisabled={isMe}
                            onClick={() =>
                              update(u, {
                                status: blocked ? "active" : "blocked",
                              })
                            }
                          >
                            {blocked ? "Unblock" : "Block"}
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <AdminPager meta={data.pagination} onChange={setPage} />
        </>
      )}
    </div>
  );
}
