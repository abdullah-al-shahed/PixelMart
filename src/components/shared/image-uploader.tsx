"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { uploadFile } from "@/lib/upload";
import { IMAGE_EXTENSIONS, MAX_IMAGE_BYTES } from "@/constants/upload";

export function ImageUploader({
  value,
  onChange,
  max = 1,
  onBusyChange,
}: {
  value: string[];
  onChange: (urls: string[]) => void;
  max?: number;
  onBusyChange?: (busy: boolean) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const list = Array.from(files);

    if (value.length + list.length > max) {
      toast.error(`You can add up to ${max} image${max > 1 ? "s" : ""}`);
      return;
    }
    for (const f of list) {
      const ext = f.name.split(".").pop()?.toLowerCase() ?? "";
      if (!IMAGE_EXTENSIONS.includes(ext)) {
        toast.error(`${f.name}: use JPG, PNG or WEBP`);
        return;
      }
      if (f.size > MAX_IMAGE_BYTES) {
        toast.error(`${f.name} is larger than 5 MB`);
        return;
      }
    }

    setUploading(true);
    onBusyChange?.(true);
    const urls: string[] = [];
    try {
      for (const f of list) {
        const result = await uploadFile("image", f);
        if (result.publicUrl) urls.push(result.publicUrl);
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      if (urls.length > 0) onChange([...value, ...urls]);
      setUploading(false);
      onBusyChange?.(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="flex flex-wrap gap-3">
      {value.map((url) => (
        <div
          key={url}
          className="relative size-28 overflow-hidden rounded-lg border border-border bg-muted"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt="" className="size-full object-cover" />
          <button
            type="button"
            aria-label="Remove image"
            onClick={() => onChange(value.filter((u) => u !== url))}
            className="absolute right-1 top-1 rounded-full bg-background/90 p-1 shadow hover:bg-background"
          >
            <X className="size-3.5" />
          </button>
        </div>
      ))}

      {value.length < max && (
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="flex size-28 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-input text-xs text-muted-foreground transition-colors hover:border-primary hover:text-primary disabled:opacity-60"
        >
          {uploading ? (
            <Loader2 className="size-5 animate-spin" />
          ) : (
            <ImagePlus className="size-5" />
          )}
          {uploading ? "Uploading..." : "Add image"}
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp"
        multiple={max > 1}
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
    </div>
  );
}