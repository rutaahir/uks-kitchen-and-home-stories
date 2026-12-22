import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import { ChevronDown, Plus, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { GalleryImageUpload, SingleImageUpload } from "@/components/admin/ImageUploadField";
import { saveAdminProduct } from "@/lib/admin.functions";
import type { Product, ProductVariant } from "@/lib/admin-store.server";
import { NAMED_COLORS } from "@/lib/colors";

const PRESET_FINISHES = [
  { name: "Black", color: "#1c1b19" },
  { name: "Gunmetal", color: "#4b5259" },
  { name: "Rose Copper", color: "#d48a73" },
  { name: "Stainless Steel", color: "#b8bfc4" },
  { name: "Brushed Brass", color: "#c7a76c" },
];

const SUGGESTED_BRANDS = ["MIELE", "BORA", "SIEMENS", "QUOOKER", "FALMEC"];
const SUGGESTED_SUBCATEGORIES = [
  "Hobs & Induction",
  "Ovens & Steam",
  "Kitchen Sinks & Accessories",
  "Range Hoods & Extractors",
  "Dishwashers",
  "Coffee Machines",
  "Refrigeration & Freezers",
  "Boiling-Water Taps",
  "Washing & Drying",
  "Vacuum Cleaners",
  "Kitchen Utensils & Accessories",
  "QVac Systems",
];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const inputClass =
  "mt-2 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 outline-none focus:border-[#8B6B43] focus:ring-2 focus:ring-[#8B6B43]/15";
const labelClass = "block text-[11px] font-semibold tracking-[0.12em] text-stone-700 uppercase";

export function ProductForm({ initial }: { initial?: Product }) {
  const navigate = useNavigate();
  const router = useRouter();
  const [name, setName] = useState(initial?.name ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugEdited, setSlugEdited] = useState(Boolean(initial));
  const [brand, setBrand] = useState(initial?.brand ?? "");
  const [subcategory, setSubcategory] = useState(initial?.subcategory ?? "");
  const [mainImage, setMainImage] = useState(initial?.mainImage ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [price, setPrice] = useState(initial?.price ?? "");
  const [offerPrice, setOfferPrice] = useState(initial?.offerPrice ?? "");
  const [gallery, setGallery] = useState<string[]>(initial?.gallery ?? []);
  const [variants, setVariants] = useState<ProductVariant[]>(initial?.variants ?? []);
  const [activeVariantId, setActiveVariantId] = useState<string | null>(
    initial?.variants?.[0]?.id ?? null,
  );
  const [showCustomUpload, setShowCustomUpload] = useState(false);
  const [colorDropdownOpen, setColorDropdownOpen] = useState(false);
  const [active, setActive] = useState(initial?.active ?? true);
  const [featuredInOffers, setFeaturedInOffers] = useState(initial?.featuredInOffers ?? false);
  const [saving, setSaving] = useState(false);

  function onNameChange(val: string) {
    setName(val);
    if (!slugEdited) {
      setSlug(slugify(val));
    }
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!mainImage.trim()) {
      toast.error("Please upload or paste a main display photo");
      return;
    }
    const incomplete = variants.find((v) => !v.name.trim() || !v.image.trim());
    if (incomplete) {
      toast.error("Please give each color variant a name and a photo (or remove unused variants)");
      return;
    }
    const cleanVariants = variants.map((v) => ({ ...v, name: v.name.trim() }));
    setSaving(true);
    try {
      await saveAdminProduct({
        data: {
          ...(initial?.id ? { id: initial.id } : {}),
          name,
          slug: slug || slugify(name),
          brand,
          subcategory,
          mainImage,
          description,
          price,
          offerPrice,
          gallery,
          variants: cleanVariants,
          active,
          featuredInOffers,
        },
      });
      await router.invalidate();
      toast.success(initial ? "Product updated" : "Product added to catalog");
      await navigate({ to: "/admin" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save product");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      <div>
        <Link
          to="/admin"
          className="text-xs font-semibold tracking-[0.12em] text-[#8B6B43] uppercase hover:underline"
        >
          ← BACK TO CATALOG
        </Link>
        <h1 className="mt-2 border-b border-stone-200 pb-4 font-serif text-3xl font-medium text-stone-900">
          {initial ? "Edit Product" : "Add New Product"}
        </h1>
      </div>

      <form
        onSubmit={onSubmit}
        className="space-y-6 rounded-xl border border-stone-200 bg-white p-6 shadow-xs md:p-8"
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className={labelClass}>PRODUCT NAME *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => onNameChange(e.target.value)}
              placeholder="Enter product title..."
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>SLUG (URL STRING) *</label>
            <input
              type="text"
              required
              value={slug}
              onChange={(e) => {
                setSlugEdited(true);
                setSlug(e.target.value);
              }}
              placeholder="auto-generated-slug-format"
              className={inputClass}
            />
            <p className="mt-1.5 text-[11px] text-stone-500">
              Preview: /shop/product/{slug || "slug-placeholder"}
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className={labelClass}>BRAND / CATEGORY *</label>
            <input
              type="text"
              required
              list="admin-brand-options"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="Type to search or create category..."
              className={inputClass}
            />
            <datalist id="admin-brand-options">
              {SUGGESTED_BRANDS.map((b) => (
                <option key={b} value={b} />
              ))}
            </datalist>
          </div>

          <div>
            <label className={labelClass}>SUBCATEGORY / ITEM TYPE</label>
            <input
              type="text"
              list="admin-subcategory-options"
              value={subcategory}
              onChange={(e) => setSubcategory(e.target.value)}
              placeholder="Select or type subcategory..."
              className={inputClass}
            />
            <datalist id="admin-subcategory-options">
              {SUGGESTED_SUBCATEGORIES.map((s) => (
                <option key={s} value={s} />
              ))}
            </datalist>
            <p className="mt-1.5 text-[11px] text-stone-500">
              Used for left sidebar filtering on the Appliances page.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className={labelClass}>PRICE (OPTIONAL)</label>
            <input
              type="text"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="e.g. £2,499"
              className={inputClass}
            />
            <p className="mt-1.5 text-[11px] text-stone-500">
              Leave blank to hide price on the storefront.
            </p>
          </div>

          <div>
            <label className={labelClass}>OFFER PRICE (OPTIONAL)</label>
            <input
              type="text"
              value={offerPrice}
              onChange={(e) => setOfferPrice(e.target.value)}
              placeholder="e.g. £1,999"
              className={inputClass}
            />
            <p className="mt-1.5 text-[11px] text-stone-500">
              Shown alongside a strikethrough regular price when Price is set.
            </p>
          </div>
        </div>

        <SingleImageUpload
          label="MAIN DISPLAY PHOTO"
          required
          value={mainImage}
          onChange={setMainImage}
        />

        <div>
          <label className={labelClass}>DESCRIPTION *</label>
          <textarea
            required
            rows={5}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter rich details, dimensions, specs, and materials..."
            className={inputClass}
          />
        </div>

        <GalleryImageUpload
          label="GALLERY SHOWCASE (MULTIPLE)"
          values={gallery}
          onChange={setGallery}
        />

        <div className="space-y-4 rounded-lg border border-stone-200 bg-stone-50/50 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className={labelClass}>COLOR / FINISH VARIANTS (OPTIONAL)</h3>
              <p className="mt-1 text-xs text-stone-600">
                Add finish options and click any color tab below to set its name and photo.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const newId = crypto.randomUUID();
                setVariants((prev) => [
                  ...prev,
                  {
                    id: newId,
                    name: "",
                    color: "#b8bfc4",
                    image: "",
                  },
                ]);
                setActiveVariantId(newId);
                setShowCustomUpload(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#8B6B43] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#755835]"
            >
              <Plus className="size-3.5" /> Add Color Variant
            </button>
          </div>

          {variants.length > 0 &&
            (() => {
              const currentVariant = variants.find((v) => v.id === activeVariantId) ?? variants[0]!;
              const currentIdx = variants.findIndex((v) => v.id === currentVariant.id);
              const uploadedChoices = Array.from(new Set([mainImage, ...gallery].filter(Boolean)));

              return (
                <div className="space-y-4">
                  {/* Compact Horizontal Swatch Tabs */}
                  <div className="flex flex-wrap items-center gap-2 rounded-lg border border-stone-200 bg-white p-2.5">
                    {variants.map((v, idx) => {
                      const isActive = v.id === currentVariant.id;
                      const isReady = Boolean(v.name.trim() && v.image.trim());
                      return (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => {
                            setActiveVariantId(v.id);
                            setShowCustomUpload(false);
                          }}
                          className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition-all ${
                            isActive
                              ? "border-[#8B6B43] bg-[#F5EFE6] text-[#8B6B43] shadow-2xs"
                              : "border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100"
                          }`}
                        >
                          <span
                            className="size-3.5 rounded-full border border-black/15"
                            style={{ backgroundColor: v.color }}
                          />
                          <span>{v.name.trim() || `Color #${idx + 1}`}</span>
                          {v.image && (
                            <img
                              src={v.image}
                              alt=""
                              className="size-4 rounded-xs border border-stone-300 object-cover"
                            />
                          )}
                          {!isReady && (
                            <span
                              title="Needs name and photo"
                              className="size-1.5 rounded-full bg-amber-500"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Single Active Variant Editor */}
                  <div className="space-y-4 rounded-lg border border-stone-200 bg-white p-4 shadow-2xs">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-3">
                      <span className="text-xs font-semibold text-stone-800">
                        Editing Color #{currentIdx + 1}
                        {currentVariant.name ? ` — ${currentVariant.name}` : ""}
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="mr-1 text-[11px] font-medium text-stone-500">
                          Presets:
                        </span>
                        {PRESET_FINISHES.map((preset) => {
                          const isSelected =
                            currentVariant.name.toLowerCase() === preset.name.toLowerCase();
                          return (
                            <button
                              key={preset.name}
                              type="button"
                              onClick={() =>
                                setVariants((prev) =>
                                  prev.map((v) =>
                                    v.id === currentVariant.id
                                      ? { ...v, name: preset.name, color: preset.color }
                                      : v,
                                  ),
                                )
                              }
                              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                                isSelected
                                  ? "border-[#8B6B43] bg-[#F5EFE6] text-[#8B6B43]"
                                  : "border-stone-200 text-stone-700 hover:bg-stone-100"
                              }`}
                            >
                              <span
                                className="size-2.5 rounded-full border border-black/15"
                                style={{ backgroundColor: preset.color }}
                              />
                              {preset.name}
                            </button>
                          );
                        })}
                        <button
                          type="button"
                          onClick={() => {
                            const remaining = variants.filter((v) => v.id !== currentVariant.id);
                            setVariants(remaining);
                            setActiveVariantId(remaining[0]?.id ?? null);
                          }}
                          className="ml-2 inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="size-3.5" /> Remove
                        </button>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-[1fr_160px]">
                      <div className="relative">
                        <label className={labelClass}>FINISH / COLOR NAME *</label>
                        <div className="relative mt-2">
                          <input
                            type="text"
                            value={currentVariant.name}
                            onFocus={() => setColorDropdownOpen(true)}
                            onBlur={() => setTimeout(() => setColorDropdownOpen(false), 150)}
                            onChange={(e) => {
                              const typed = e.target.value;
                              const exact = NAMED_COLORS.find(
                                (c) => c.name.toLowerCase() === typed.trim().toLowerCase(),
                              );
                              setVariants((prev) =>
                                prev.map((v) =>
                                  v.id === currentVariant.id
                                    ? { ...v, name: typed, ...(exact ? { color: exact.hex } : {}) }
                                    : v,
                                ),
                              );
                              setColorDropdownOpen(true);
                            }}
                            placeholder="Type color name (e.g. Navy, Gold, Red, Rose Copper)..."
                            className="w-full rounded-lg border border-stone-300 bg-white py-2.5 pr-9 pl-3.5 text-sm text-stone-900 placeholder:text-stone-400 outline-none focus:border-[#8B6B43] focus:ring-2 focus:ring-[#8B6B43]/15"
                          />
                          <button
                            type="button"
                            aria-label="Toggle color list"
                            onMouseDown={(e) => {
                              e.preventDefault();
                              setColorDropdownOpen((o) => !o);
                            }}
                            className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-stone-500 hover:bg-stone-100"
                          >
                            <ChevronDown className="size-4" />
                          </button>
                        </div>

                        {colorDropdownOpen &&
                          (() => {
                            const q = currentVariant.name.trim().toLowerCase();
                            const matches = q
                              ? NAMED_COLORS.filter((c) => c.name.toLowerCase().includes(q))
                              : NAMED_COLORS;
                            return (
                              <div className="absolute z-30 mt-1 max-h-56 w-full overflow-y-auto rounded-lg border border-stone-200 bg-white py-1 shadow-lg">
                                {matches.length === 0 ? (
                                  <p className="px-3.5 py-2 text-xs text-stone-500">
                                    No matching preset — custom name "{currentVariant.name}" will be
                                    used.
                                  </p>
                                ) : (
                                  matches.map((c) => (
                                    <button
                                      key={c.name}
                                      type="button"
                                      onMouseDown={(e) => {
                                        e.preventDefault();
                                        setVariants((prev) =>
                                          prev.map((v) =>
                                            v.id === currentVariant.id
                                              ? { ...v, name: c.name, color: c.hex }
                                              : v,
                                          ),
                                        );
                                        setColorDropdownOpen(false);
                                      }}
                                      className="flex w-full items-center justify-between px-3.5 py-2 text-left text-xs text-stone-800 hover:bg-[#F5EFE6]"
                                    >
                                      <span className="flex items-center gap-2.5 font-medium">
                                        <span
                                          className="size-4 shrink-0 rounded-full border border-black/15"
                                          style={{ backgroundColor: c.hex }}
                                        />
                                        {c.name}
                                      </span>
                                      <span className="font-mono text-[11px] text-stone-400">
                                        {c.hex}
                                      </span>
                                    </button>
                                  ))
                                )}
                              </div>
                            );
                          })()}
                      </div>
                      <div>
                        <label className={labelClass}>SWATCH COLOR</label>
                        <div className="mt-2 flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-2.5 py-1.5">
                          <input
                            type="color"
                            value={currentVariant.color}
                            onChange={(e) =>
                              setVariants((prev) =>
                                prev.map((v) =>
                                  v.id === currentVariant.id ? { ...v, color: e.target.value } : v,
                                ),
                              )
                            }
                            className="h-7 w-9 cursor-pointer border-0 bg-transparent p-0"
                          />
                          <span className="font-mono text-xs text-stone-600">
                            {currentVariant.color}
                          </span>
                        </div>
                      </div>
                    </div>

                    {uploadedChoices.length > 0 && (
                      <div>
                        <p className="mb-2 text-[11px] font-semibold tracking-[0.12em] text-stone-700 uppercase">
                          PICK PHOTO FOR THIS COLOR (1-CLICK):
                        </p>
                        <div className="flex flex-wrap gap-2.5">
                          {uploadedChoices.map((imgUrl) => {
                            const activePick = currentVariant.image === imgUrl;
                            return (
                              <button
                                key={imgUrl}
                                type="button"
                                onClick={() =>
                                  setVariants((prev) =>
                                    prev.map((v) =>
                                      v.id === currentVariant.id ? { ...v, image: imgUrl } : v,
                                    ),
                                  )
                                }
                                className={`overflow-hidden rounded-md border-2 transition-all ${
                                  activePick
                                    ? "border-[#8B6B43] ring-2 ring-[#8B6B43]/30"
                                    : "border-stone-200 opacity-80 hover:opacity-100"
                                }`}
                              >
                                <img
                                  src={imgUrl}
                                  alt="Choose variant"
                                  className="h-14 w-16 object-cover"
                                />
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <div>
                      <button
                        type="button"
                        onClick={() => setShowCustomUpload((s) => !s)}
                        className="text-xs font-semibold text-[#8B6B43] hover:underline"
                      >
                        {showCustomUpload
                          ? "− Hide upload box"
                          : "+ Or upload / paste a different photo for this color"}
                      </button>

                      {(showCustomUpload || uploadedChoices.length === 0) && (
                        <div className="mt-3">
                          <SingleImageUpload
                            label="VARIANT PHOTO"
                            required
                            value={currentVariant.image}
                            onChange={(url) =>
                              setVariants((prev) =>
                                prev.map((v) =>
                                  v.id === currentVariant.id ? { ...v, image: url } : v,
                                ),
                              )
                            }
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })()}
        </div>

        <div className="space-y-3 rounded-lg border border-stone-200 bg-stone-50/70 p-4">
          <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-stone-800">
            <input
              type="checkbox"
              checked={active}
              onChange={(e) => setActive(e.target.checked)}
              className="size-4 accent-[#8B6B43]"
            />
            Make this product active immediately in the shop catalog
          </label>
          <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-stone-800">
            <input
              type="checkbox"
              checked={featuredInOffers}
              onChange={(e) => setFeaturedInOffers(e.target.checked)}
              className="size-4 accent-[#8B6B43]"
            />
            Feature this product in Home Page Offers
          </label>
        </div>

        <div className="flex items-center gap-3 border-t border-stone-200 pt-5">
          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-[#8B6B43] px-6 py-2.5 text-xs font-semibold tracking-[0.12em] text-white uppercase shadow-xs transition-colors hover:bg-[#755835] disabled:opacity-60"
          >
            {saving ? "SAVING..." : "SAVE SPECIFICATIONS →"}
          </button>
          <Link
            to="/admin"
            className="rounded-lg border border-stone-300 bg-white px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-stone-700 uppercase hover:bg-stone-100"
          >
            CANCEL
          </Link>
        </div>
      </form>
    </div>
  );
}
