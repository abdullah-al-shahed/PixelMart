"use client";

import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { api, ApiClientError } from "@/lib/api";
import { useApi } from "@/hooks/use-api";
import { Button } from "@/components/ui/button";
import type { Category } from "@/types/product";

const inputCls =
  "h-10 flex-1 rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function AdminCategoriesView() {
  const { data, error, reload } = useApi<{ data: Category[] }>("/categories");

  const [name, setName] = useState("");
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  const run = async (fn: () => Promise<unknown>, ok: string) => {
    try {
      await fn();
      toast.success(ok);
      reload();
      return true;
    } catch (err) {
      toast.error(err instanceof ApiClientError ? err.message : "Something went wrong");
      return false;
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setAdding(true);
    const ok = await run(
      () => api("/categories", { method: "POST", body: { name: name.trim() } }),
      "Category added"
    );
    if (ok) setName("");
    setAdding(false);
  };

  const handleSave = async (id: string) => {
    if (!editName.trim()) return;
    const ok = await run(
      () => api(`/categories/${id}`, { method: "PATCH", body: { name: editName.trim() } }),
      "Category updated"
    );
    if (ok) setEditingId(null);
  };

  const handleDelete = async (c: Category) => {
    if (!window.confirm(`Delete "${c.name}"?`)) return;
    await run(() => api(`/categories/${c._id}`, { method: "DELETE" }), "Category deleted");
  };

  return (
    <div className="max-w-2xl space-y-4">
      <form onSubmit={handleAdd} className="flex gap-3">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New category name"
          maxLength={40}
          className={inputCls}
        />
        <Button type="submit" isDisabled={adding || !name.trim()}>
          {adding ? "Adding..." : "Add category"}
        </Button>
      </form>

      {error ? (
        <div className="rounded-xl border border-border bg-card p-8 text-center">
          <p className="text-destructive">{error}</p>
          <Button className="mt-4" onClick={reload}>Try again</Button>
        </div>
      ) : !data ? (
        <div className="h-48 animate-pulse rounded-xl bg-muted" />
      ) : data.data.length === 0 ? (
        <p className="rounded-xl border border-border bg-card p-8 text-center text-muted-foreground">
          No categories yet.
        </p>
      ) : (
        <ul className="divide-y divide-border rounded-xl border border-border bg-card">
          {data.data.map((c) => (
            <li key={c._id} className="flex items-center gap-3 p-4">
              {editingId === c._id ? (
                <>
                  <input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    maxLength={40}
                    className={inputCls}
                    autoFocus
                  />
                  <Button size="sm" onClick={() => handleSave(c._id)}>Save</Button>
                  <Button size="sm" variant="ghost" onClick={() => setEditingId(null)}>
                    Cancel
                  </Button>
                </>
              ) : (
                <>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">{c.name}</p>
                    <p className="text-xs text-muted-foreground">/{c.slug}</p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Edit ${c.name}`}
                    onClick={() => { setEditingId(c._id); setEditName(c.name); }}
                    className="rounded-md p-2 text-muted-foreground hover:bg-muted"
                  >
                    <Pencil className="size-4" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${c.name}`}
                    onClick={() => handleDelete(c)}
                    className="rounded-md p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}