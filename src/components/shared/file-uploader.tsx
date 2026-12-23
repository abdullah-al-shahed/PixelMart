"use client";

import { useRef, useState } from "react";
import { FileArchive, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { uploadFile } from "@/lib/upload";
import { formatBytes } from "@/lib/format";
import { FILE_TYPES, MAX_FILE_BYTES } from "@/constants/upload";

export interface UploadedFile {
  key: string;
  name: string;
  type: string;
  sizeLabel: string;
}

export function FileUploader({
  value,
  onChange,
  onBusyChange,
}: {
  value: UploadedFile | null;
  onChange: (file: UploadedFile | null) => void;
  onBusyChange?: (busy: boolean) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    const ext = file.name.split(".").pop()?.toUpperCase() ?? "";
    if (!FILE_TYPES.includes(ext)) {
      toast.error(`Allowed file types: ${FILE_TYPES.join(", ")}`);
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      toast.error("Product files cannot be larger than 50 MB");
      return;
    }

    setUploading(true);
    onBusyChange?.(true);
    try {
      const { path } = await uploadFile("file", file);
      onChange({
        key: path,
        name: file.name,
        type: ext,
        sizeLabel: formatBytes(file.size),
      });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      onBusyChange?.(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div>
      {value ? (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/40 p-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
              <FileArchive className="size-5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{value.name}</p>
              <p className="text-xs text-muted-foreground">
                {value.type} · {value.sizeLabel} · stored privately
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Remove file"
            onClick={() => onChange(null)}
            className="rounded-full p-1.5 hover:bg-accent"
          >
            <X className="size-4" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="flex w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-input px-4 py-8 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary disabled:opacity-60"
        >
          {uploading ? (
            <Loader2 className="size-6 animate-spin" />
          ) : (
            <FileArchive className="size-6" />
          )}
          {uploading
            ? "Uploading file..."
            : `Choose product file (${FILE_TYPES.join(", ")}, up to 50 MB)`}
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={FILE_TYPES.map((t) => `.${t.toLowerCase()}`).join(",")}
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
    </div>
  );
}