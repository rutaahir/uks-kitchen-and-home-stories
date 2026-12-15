import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { SingleImageUpload } from "@/components/admin/ImageUploadField";
import { saveAdminOffer } from "@/lib/admin.functions";
import type { OfferCard } from "@/lib/admin-store.server";

const inputClass =
  "mt-2 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 outline-none focus:border-[#8B6B43] focus:ring-2 focus:ring-[#8B6B43]/15";
const labelClass = "block text-[11px] font-semibold tracking-[0.12em] text-stone-700 uppercase";

export function OfferForm({ initial }: { initial?: OfferCard }) {
  const navigate = useNavigate();
  const router = useRouter();
  const [title, setTitle] = useState(initial?.title ?? "");
  const [badgeLabel, setBadgeLabel] = useState(initial?.badgeLabel ?? "EXCLUSIVE OFFER");
  const [image, setImage] = useState(initial?.image ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [buttonText, setButtonText] = useState(initial?.buttonText ?? "EXPLORE OFFER");
  const [buttonLink, setButtonLink] = useState(initial?.buttonLink ?? "/shop");
  const [displayOrder, setDisplayOrder] = useState(initial?.displayOrder ?? 1);
  const [active, setActive] = useState(initial?.active ?? true);
  const [saving, setSaving] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!image.trim()) {
      toast.error("Please upload or paste an offer card image");
      return;
    }
    setSaving(true);
    try {
      await saveAdminOffer({
        data: {
          ...(initial?.id ? { id: initial.id } : {}),
          title,
          badgeLabel,
          image,
          description,
          buttonText,
          buttonLink,
          displayOrder,
          active,
        },
      });
      await router.invalidate();
      toast.success(initial ? "Offer card updated" : "Offer card created");
      await navigate({ to: "/admin/offers" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save offer");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      <div>
        <Link
          to="/admin/offers"
          className="text-xs font-semibold tracking-[0.12em] text-[#8B6B43] uppercase hover:underline"
        >
          ← BACK TO OFFERS
        </Link>
        <h1 className="mt-2 border-b border-stone-200 pb-4 font-serif text-3xl font-medium text-stone-900">
          {initial ? "Edit Offer Card" : "Add New Offer Card"}
        </h1>
      </div>

      <form
        onSubmit={onSubmit}
        className="space-y-6 rounded-xl border border-stone-200 bg-white p-6 shadow-xs md:p-8"
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className={labelClass}>OFFER TITLE *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Complimentary Bora Extraction Upgrade"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>BADGE LABEL</label>
            <input
              type="text"
              value={badgeLabel}
              onChange={(e) => setBadgeLabel(e.target.value)}
              placeholder="EXCLUSIVE OFFER"
              className={inputClass}
            />
          </div>
        </div>

        <SingleImageUpload label="OFFER CARD IMAGE" required value={image} onChange={setImage} />

        <div>
          <label className={labelClass}>DESCRIPTION *</label>
          <textarea
            required
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the offer details..."
            className={inputClass}
          />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <label className={labelClass}>BUTTON TEXT</label>
            <input
              type="text"
              value={buttonText}
              onChange={(e) => setButtonText(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>BUTTON LINK</label>
            <input
              type="text"
              value={buttonLink}
              onChange={(e) => setButtonLink(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>DISPLAY ORDER (1 OR 2)</label>
            <input
              type="number"
              min={1}
              value={displayOrder}
              onChange={(e) => setDisplayOrder(Number(e.target.value) || 1)}
              className={inputClass}
            />
          </div>
        </div>

        <div className="rounded-lg border border-stone-200 bg-stone-50/70 p-4">
          <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-stone-800">
            <input
              type="checkbox"
              checked={active}
              onChange={(e) => setActive(e.target.checked)}
              className="size-4 accent-[#8B6B43]"
            />
            Show this offer card on the Home page
          </label>
        </div>

        <div className="flex items-center gap-3 border-t border-stone-200 pt-5">
          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-[#8B6B43] px-6 py-2.5 text-xs font-semibold tracking-[0.12em] text-white uppercase shadow-xs transition-colors hover:bg-[#755835] disabled:opacity-60"
          >
            {saving ? "SAVING..." : "SAVE OFFER CARD →"}
          </button>
          <Link
            to="/admin/offers"
            className="rounded-lg border border-stone-300 bg-white px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-stone-700 uppercase hover:bg-stone-100"
          >
            CANCEL
          </Link>
        </div>
      </form>
    </div>
  );
}
