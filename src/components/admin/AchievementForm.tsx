import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import { Award } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { GalleryImageUpload, SingleImageUpload } from "@/components/admin/ImageUploadField";
import { saveAdminAchievement } from "@/lib/admin.functions";
import type { Achievement } from "@/lib/admin-store.server";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const inputClass =
  "mt-2 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 outline-none focus:border-[#8B6B43] focus:ring-2 focus:ring-[#8B6B43]/15";
const labelClass = "text-[11px] font-semibold tracking-[0.12em] text-stone-700 uppercase";

export function AchievementForm({ initial }: { initial?: Achievement }) {
  const navigate = useNavigate();
  const router = useRouter();
  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugEdited, setSlugEdited] = useState(Boolean(initial));
  const [displayOrder, setDisplayOrder] = useState(initial?.displayOrder ?? 0);
  const [shortSummary, setShortSummary] = useState(initial?.shortSummary ?? "");
  const [fullStory, setFullStory] = useState(initial?.fullStory ?? "");
  const [coverImage, setCoverImage] = useState(initial?.coverImage ?? "");
  const [gallery, setGallery] = useState<string[]>(initial?.gallery ?? []);
  const [showPreview, setShowPreview] = useState(true);
  const [saving, setSaving] = useState(false);

  const wordCount = fullStory.trim() ? fullStory.trim().split(/\s+/).length : 0;

  async function saveWithStatus(status: "active" | "draft") {
    if (!title.trim() || !shortSummary.trim() || !fullStory.trim() || !coverImage.trim()) {
      toast.error("Please fill in title, summary, story, and cover photo");
      return;
    }
    setSaving(true);
    try {
      await saveAdminAchievement({
        data: {
          ...(initial?.id ? { id: initial.id } : {}),
          title,
          slug: slug || slugify(title),
          displayOrder,
          shortSummary,
          fullStory,
          coverImage,
          gallery,
          status,
        },
      });
      await router.invalidate();
      toast.success(status === "active" ? "Achievement published" : "Saved as draft");
      await navigate({ to: "/admin/achievements" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save achievement");
    } finally {
      setSaving(false);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void saveWithStatus("active");
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      <div>
        <Link
          to="/admin/achievements"
          className="text-xs font-semibold tracking-[0.12em] text-[#8B6B43] uppercase hover:underline"
        >
          ← BACK TO ACHIEVEMENTS LIST
        </Link>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4">
          <div>
            <h1 className="flex items-center gap-2 font-serif text-3xl font-medium text-stone-900">
              <Award className="size-6 text-[#8B6B43]" strokeWidth={1.6} />
              {initial ? "Edit Achievement" : "Create New Achievement"}
            </h1>
            <p className="mt-1 text-sm text-stone-600">
              Showcase awards, architectural design honours, and milestones across the UKS platform.
            </p>
          </div>
          <span className="rounded-md bg-[#F5EFE6] px-3 py-1 text-xs font-semibold tracking-[0.12em] text-[#8B6B43] uppercase">
            {initial ? initial.status : "NEW ENTRY"}
          </span>
        </div>
      </div>

      <form onSubmit={onSubmit} className="space-y-6">
        <div className="space-y-5 rounded-xl border border-stone-200 bg-white p-6 shadow-2xs md:p-8">
          <div>
            <h2 className="text-base font-semibold text-stone-900">Accolade Information</h2>
            <p className="text-xs text-stone-600">
              Specify the official award title, clean URL slug, and frontend display priority.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className={`block ${labelClass}`}>ACHIEVEMENT NAME / TITLE *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (!slugEdited) setSlug(slugify(e.target.value));
                }}
                placeholder="e.g. Master Retailer of the Year 2024"
                className={inputClass}
              />
            </div>

            <div>
              <label className={`block ${labelClass}`}>DISPLAY ORDER PRIORITY</label>
              <input
                type="number"
                min={0}
                value={displayOrder}
                onChange={(e) => setDisplayOrder(Number(e.target.value) || 0)}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className={`block ${labelClass}`}>URL SLUG (PERMANENT LINK) *</label>
            <div className="mt-2 flex overflow-hidden rounded-lg border border-stone-300 bg-white focus-within:border-[#8B6B43] focus-within:ring-2 focus-within:ring-[#8B6B43]/15">
              <span className="border-r border-stone-300 bg-stone-100 px-3.5 py-2.5 text-xs font-medium text-stone-600">
                /achievements/
              </span>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => {
                  setSlugEdited(true);
                  setSlug(e.target.value);
                }}
                placeholder="master-retailer-of-the-year-2024"
                className="flex-1 px-3.5 py-2.5 text-sm text-stone-900 outline-none"
              />
            </div>
          </div>
        </div>

        <div className="space-y-5 rounded-xl border border-stone-200 bg-white p-6 shadow-2xs md:p-8">
          <h2 className="text-base font-semibold text-stone-900">
            Editorial Story &amp; Narrative
          </h2>
          <div>
            <div className="flex items-center justify-between">
              <label className={labelClass}>SHORT SUMMARY (ABOUT US CARD) *</label>
              <span className="text-xs font-medium text-stone-500">
                {shortSummary.length} characters
              </span>
            </div>
            <textarea
              required
              rows={3}
              value={shortSummary}
              onChange={(e) => setShortSummary(e.target.value)}
              placeholder="A concise, punchy 1-2 sentence overview shown on the card on the About Us page..."
              className={inputClass}
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className={labelClass}>COMPREHENSIVE STORY &amp; JURY CITATION *</label>
              <span className="text-xs font-medium text-stone-500">{wordCount} words</span>
            </div>
            <textarea
              required
              rows={6}
              value={fullStory}
              onChange={(e) => setFullStory(e.target.value)}
              placeholder="Detail the complete journey behind this accolade, design philosophy, materials, client brief, jury citations, and architectural craftsmanship..."
              className={inputClass}
            />
          </div>
        </div>

        <div className="space-y-5 rounded-xl border border-stone-200 bg-white p-6 shadow-2xs md:p-8">
          <h2 className="text-base font-semibold text-stone-900">
            Visual Assets &amp; Photography
          </h2>
          <SingleImageUpload
            label="PRIMARY COVER & THUMBNAIL PHOTO"
            required
            value={coverImage}
            onChange={setCoverImage}
          />
          <GalleryImageUpload
            label="ACHIEVEMENT PORTFOLIO GALLERY"
            values={gallery}
            onChange={setGallery}
          />
        </div>

        <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-2xs md:p-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-stone-900">Live Public Preview</h2>
              <p className="text-xs text-stone-600">
                Real-time demonstration of how this accolade card appears on the About Us page.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowPreview((p) => !p)}
              className="rounded-md border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100"
            >
              {showPreview ? "Collapse Preview" : "Show Preview"}
            </button>
          </div>

          {showPreview && (
            <div className="mx-auto mt-6 max-w-sm overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm">
              <div className="relative aspect-[16/10] bg-stone-100">
                <img
                  src={coverImage || "/images/kitchen-luxury.webp"}
                  alt={title || "Achievement preview"}
                  className="size-full object-cover"
                />
                <span className="absolute top-3 left-3 rounded bg-stone-900/85 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-white uppercase">
                  ACHIEVEMENT
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-serif text-xl text-stone-900">
                  {title || "Your Achievement Title Here"}
                </h3>
                <p className="mt-2 line-clamp-3 text-xs leading-5 text-stone-600">
                  {shortSummary ||
                    "A punchy, concise summary will appear here explaining the accolade, jury recognition, or design honour."}
                </p>
                <p className="mt-4 text-[11px] font-semibold tracking-[0.12em] text-[#8B6B43] uppercase">
                  EXPLORE FULL DETAILS &amp; GALLERY →
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3">
          <Link
            to="/admin/achievements"
            className="rounded-lg border border-stone-300 bg-white px-5 py-2.5 text-xs font-semibold text-stone-700 hover:bg-stone-100"
          >
            Cancel
          </Link>
          <button
            type="button"
            disabled={saving}
            onClick={() => void saveWithStatus("draft")}
            className="rounded-lg border border-stone-300 bg-white px-5 py-2.5 text-xs font-semibold text-stone-800 hover:bg-stone-100 disabled:opacity-60"
          >
            Save as Draft
          </button>
          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-[#8B6B43] px-6 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-[#755835] disabled:opacity-60"
          >
            {saving ? "Saving..." : "Publish Achievement"}
          </button>
        </div>
      </form>
    </div>
  );
}
