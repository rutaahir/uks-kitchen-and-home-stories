import { Upload, X } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

import { uploadAdminImage } from "@/lib/admin.functions";
import { cn } from "@/lib/utils";

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

type SingleProps = {
  label: string;
  required?: boolean;
  value: string;
  onChange: (url: string) => void;
  helperText?: string;
};

export function SingleImageUpload({ label, required, value, onChange, helperText }: SingleProps) {
  const [mode, setMode] = useState<"upload" | "url">("upload");
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFiles(files: FileList | null) {
    const file = files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be 5MB or smaller");
      return;
    }
    setUploading(true);
    try {
      const base64Data = await readFileAsBase64(file);
      const res = await uploadAdminImage({ data: { fileName: file.name, base64Data } });
      onChange(res.url);
      toast.success("Image uploaded");
    } catch {
      toast.error("Failed to upload image");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <label className="text-[11px] font-semibold tracking-[0.12em] text-stone-700 uppercase">
          {label} {required && "*"}
        </label>
        <div className="inline-flex overflow-hidden rounded-md border border-stone-300 bg-white text-[11px] font-medium">
          <button
            type="button"
            onClick={() => setMode("upload")}
            className={cn(
              "px-3 py-1 transition-colors",
              mode === "upload" ? "bg-[#8B6B43] text-white" : "text-stone-700 hover:bg-stone-100",
            )}
          >
            Upload File
          </button>
          <button
            type="button"
            onClick={() => setMode("url")}
            className={cn(
              "px-3 py-1 transition-colors",
              mode === "url" ? "bg-[#8B6B43] text-white" : "text-stone-700 hover:bg-stone-100",
            )}
          >
            Paste URL
          </button>
        </div>
      </div>

      {mode === "upload" ? (
        <div
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            void handleFiles(e.dataTransfer.files);
          }}
          className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-stone-300 bg-stone-50/70 px-4 py-6 text-center transition-colors hover:border-[#8B6B43] hover:bg-[#FAF6F0]"
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
            className="hidden"
            onChange={(e) => void handleFiles(e.target.files)}
          />
          {value ? (
            <div className="flex items-center gap-4">
              <img
                src={value}
                alt="Preview"
                className="h-16 w-20 rounded-md border border-stone-200 object-cover shadow-2xs"
              />
              <div className="text-left">
                <p className="text-xs font-semibold text-stone-800">
                  {uploading ? "Uploading..." : "Click or drag to replace image"}
                </p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onChange("");
                  }}
                  className="mt-1 text-xs font-medium text-red-600 hover:underline"
                >
                  Remove image
                </button>
              </div>
            </div>
          ) : (
            <>
              <Upload className="mb-2 size-5 text-stone-500" />
              <p className="text-xs font-medium text-stone-700">
                {uploading ? "Uploading..." : "Click or drag to upload image file"}
              </p>
              <p className="mt-1 text-[11px] text-stone-500">
                JPG, PNG, WEBP, GIF, or AVIF (Max 5MB)
              </p>
            </>
          )}
        </div>
      ) : (
        <div className="space-y-2.5">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="https://... or /images/..."
            className="w-full rounded-md border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-[#8B6B43] focus:ring-2 focus:ring-[#8B6B43]/15"
          />
          {value && (
            <img
              src={value}
              alt="URL Preview"
              className="h-20 w-28 rounded-md border border-stone-200 object-cover"
            />
          )}
        </div>
      )}

      {helperText && <p className="mt-1.5 text-[11px] text-stone-500">{helperText}</p>}
    </div>
  );
}

type GalleryProps = {
  label: string;
  values: string[];
  onChange: (urls: string[]) => void;
  helperText?: string;
};

export function GalleryImageUpload({ label, values, onChange, helperText }: GalleryProps) {
  const [urlInput, setUrlInput] = useState("");
  const [showUrl, setShowUrl] = useState(false);
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      const added: string[] = [];
      for (const file of Array.from(files)) {
        if (file.size > 5 * 1024 * 1024) {
          toast.error(`${file.name} exceeds 5MB`);
          continue;
        }
        const base64Data = await readFileAsBase64(file);
        const res = await uploadAdminImage({ data: { fileName: file.name, base64Data } });
        added.push(res.url);
      }
      if (added.length > 0) {
        onChange([...values, ...added]);
        toast.success(`Added ${added.length} image(s)`);
      }
    } catch {
      toast.error("Failed to upload gallery image");
    } finally {
      setUploading(false);
    }
  }

  function addUrl() {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    onChange([...values, trimmed]);
    setUrlInput("");
    setShowUrl(false);
  }

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <label className="text-[11px] font-semibold tracking-[0.12em] text-stone-700 uppercase">
          {label}
        </label>
        <button
          type="button"
          onClick={() => setShowUrl((s) => !s)}
          className="text-[11px] font-semibold text-[#8B6B43] hover:underline"
        >
          + Add via URL
        </button>
      </div>

      {showUrl && (
        <div className="mb-3 flex gap-2">
          <input
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="Paste image URL..."
            className="flex-1 rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 outline-none focus:border-[#8B6B43] focus:ring-2 focus:ring-[#8B6B43]/15"
          />
          <button
            type="button"
            onClick={addUrl}
            className="rounded-md bg-[#8B6B43] px-4 py-2 text-xs font-semibold text-white hover:bg-[#755835]"
          >
            Add
          </button>
        </div>
      )}

      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          void handleFiles(e.dataTransfer.files);
        }}
        className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-stone-300 bg-stone-50/70 px-4 py-5 text-center transition-colors hover:border-[#8B6B43] hover:bg-[#FAF6F0]"
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
          className="hidden"
          onChange={(e) => void handleFiles(e.target.files)}
        />
        <p className="text-xs font-semibold text-stone-700">
          {uploading ? "Uploading..." : "+ Add Gallery Images"}
        </p>
        <p className="mt-1 text-[11px] text-stone-500">
          Drag multiple files or click to browse (JPG, PNG, WEBP, GIF, AVIF up to 5MB each)
        </p>
      </div>

      {values.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-3">
          {values.map((url, idx) => (
            <div key={`${url}-${idx}`} className="group relative">
              <img
                src={url}
                alt={`Gallery ${idx + 1}`}
                className="h-16 w-20 rounded-md border border-stone-200 object-cover shadow-2xs"
              />
              <button
                type="button"
                aria-label="Remove gallery image"
                onClick={() => onChange(values.filter((_, i) => i !== idx))}
                className="absolute -top-1.5 -right-1.5 flex size-5 items-center justify-center rounded-full bg-stone-900 text-white shadow hover:bg-red-600"
              >
                <X className="size-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      {helperText && <p className="mt-1.5 text-[11px] text-stone-500">{helperText}</p>}
    </div>
  );
}
