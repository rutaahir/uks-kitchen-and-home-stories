import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Search, SlidersHorizontal } from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { container } from "@/components/site/Sections";
import { getPublicCatalog, submitProductInquiry } from "@/lib/admin.functions";
import type { Product } from "@/lib/admin-store.server";
import { cn } from "@/lib/utils";

export type ShopSearch = {
  brand?: string;
  category?: string;
  q?: string;
  page?: number;
  limit?: number;
  sort?: "popular" | "newest" | "az";
};

const VALID_LIMITS = new Set([15, 30, 60]);
const VALID_SORTS = new Set(["popular", "newest", "az"]);

export const Route = createFileRoute("/shop/")({
  validateSearch: (raw: Record<string, unknown>): ShopSearch => {
    const brand = typeof raw["brand"] === "string" && raw["brand"].trim() ? raw["brand"].trim().toUpperCase() : undefined;
    const category = typeof raw["category"] === "string" && raw["category"].trim() ? raw["category"].trim() : undefined;
    const q = typeof raw["q"] === "string" && raw["q"] ? raw["q"] : undefined;
    const rawPage = Number(raw["page"]);
    const page = Number.isFinite(rawPage) && rawPage > 1 ? Math.floor(rawPage) : undefined;
    const rawLimit = Number(raw["limit"]);
    const limit = VALID_LIMITS.has(rawLimit) && rawLimit !== 15 ? rawLimit : undefined;
    const rawSort = typeof raw["sort"] === "string" ? raw["sort"] : "";
    const sort =
      VALID_SORTS.has(rawSort) && rawSort !== "popular"
        ? (rawSort as "popular" | "newest" | "az")
        : undefined;
    return {
      ...(brand ? { brand } : {}),
      ...(category ? { category } : {}),
      ...(q ? { q } : {}),
      ...(page ? { page } : {}),
      ...(limit ? { limit } : {}),
      ...(sort ? { sort } : {}),
    };
  },
  loader: () => getPublicCatalog(),
  head: () => ({
    meta: [
      { title: "Premium Kitchen Appliances — UKS Interiors" },
      {
        name: "description",
        content:
          "Quooker boiling-water taps, Bora cooktop extractors, Siemens and Miele cooking appliances, available through UKS Interiors.",
      },
      { property: "og:title", content: "Premium Kitchen Appliances — UKS Interiors" },
      {
        property: "og:description",
        content: "Industry leading appliances chosen to complete your kitchen.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const { products, offers } = Route.useLoaderData();
  const urlSearch = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });

  const selectedBrand = urlSearch.brand ?? "ALL";
  const selectedCategory = urlSearch.category ?? "ALL";
  const search = urlSearch.q ?? "";
  const limit = urlSearch.limit ?? 15;
  const page = urlSearch.page ?? 1;
  const sortBy = urlSearch.sort ?? "popular";

  const [enquireProduct, setEnquireProduct] = useState<Product | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    try {
      sessionStorage.setItem("uks_last_shop_search", JSON.stringify(urlSearch));
    } catch {
      // ignore storage errors
    }
  }, [urlSearch]);

  function updateShopSearch(patch: Partial<ShopSearch> & { resetPage?: boolean }, replace = false) {
    const nextBrand = patch.brand !== undefined ? patch.brand : urlSearch.brand;
    const nextCategory = patch.category !== undefined ? patch.category : urlSearch.category;
    const nextQ = patch.q !== undefined ? patch.q : urlSearch.q;
    const nextLimit = patch.limit !== undefined ? patch.limit : urlSearch.limit;
    const nextSort = patch.sort !== undefined ? patch.sort : urlSearch.sort;
    const nextPage = patch.resetPage
      ? undefined
      : patch.page !== undefined
        ? patch.page > 1
          ? patch.page
          : undefined
        : urlSearch.page;

    void navigate({
      search: {
        ...(nextBrand && nextBrand !== "ALL" ? { brand: nextBrand } : {}),
        ...(nextCategory && nextCategory !== "ALL" ? { category: nextCategory } : {}),
        ...(nextQ ? { q: nextQ } : {}),
        ...(nextPage ? { page: nextPage } : {}),
        ...(nextLimit && nextLimit !== 15 ? { limit: nextLimit } : {}),
        ...(nextSort && nextSort !== "popular" ? { sort: nextSort } : {}),
      },
      replace,
    });
  }

  const brands = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of products) {
      const b = p.brand.trim().toUpperCase();
      if (!b) continue;
      counts.set(b, (counts.get(b) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([name, count]) => ({ name, count }));
  }, [products]);

  const categories = useMemo(() => {
    const counts = new Map<string, { label: string; count: number }>();
    for (const p of products) {
      if (selectedBrand !== "ALL" && p.brand.trim().toUpperCase() !== selectedBrand) {
        continue;
      }
      const raw = p.subcategory.trim();
      if (!raw) continue;
      const key = raw.toLowerCase();
      const prev = counts.get(key);
      if (prev) {
        prev.count += 1;
      } else {
        counts.set(key, { label: raw, count: 1 });
      }
    }
    return Array.from(counts.values()).sort((a, b) => a.label.localeCompare(b.label));
  }, [products, selectedBrand]);

  function handleSelectBrand(nextBrand: string) {
    let nextCat: string | undefined = selectedCategory === "ALL" ? undefined : selectedCategory;
    if (nextBrand !== "ALL" && selectedCategory !== "ALL") {
      const hasMatch = products.some(
        (p) =>
          p.brand.trim().toUpperCase() === nextBrand &&
          p.subcategory.trim().toLowerCase() === selectedCategory.toLowerCase(),
      );
      if (!hasMatch) {
        nextCat = "ALL";
      }
    }
    updateShopSearch({ brand: nextBrand, category: nextCat ?? "ALL", resetPage: true });
  }

  const sortedList = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = products.filter((p) => {
      if (selectedBrand !== "ALL" && p.brand.toUpperCase() !== selectedBrand) return false;
      if (
        selectedCategory !== "ALL" &&
        p.subcategory.toLowerCase() !== selectedCategory.toLowerCase()
      ) {
        return false;
      }
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q)
      );
    });

    const sorted = [...list];
    if (sortBy === "az") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "newest") {
      sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    return sorted;
  }, [products, selectedBrand, selectedCategory, search, sortBy]);

  const totalPages = Math.max(1, Math.ceil(sortedList.length / limit));
  const currentPage = Math.min(page, totalPages);
  const filtered = useMemo(() => {
    const start = (currentPage - 1) * limit;
    return sortedList.slice(start, start + limit);
  }, [sortedList, currentPage, limit]);

  const pageNumbers = useMemo(() => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const items: Array<number | "ellipsis"> = [1];
    if (currentPage > 3) items.push("ellipsis");
    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);
    for (let p = start; p <= end; p++) {
      items.push(p);
    }
    if (currentPage < totalPages - 2) items.push("ellipsis");
    items.push(totalPages);
    return items;
  }, [totalPages, currentPage]);

  return (
    <>
      <section className="pt-28 pb-20 lg:pt-36 lg:pb-24">
        <div className={container}>
          <div className="mb-4 flex items-center justify-between lg:hidden">
            <button
              type="button"
              onClick={() => setFiltersOpen((o) => !o)}
              className="inline-flex items-center gap-2 rounded-md border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-800 shadow-2xs"
            >
              <SlidersHorizontal className="size-4" />
              {filtersOpen ? "Hide Filters" : "Filter by Brand & Category"}
            </button>
          </div>

          <div className="grid gap-8 lg:grid-cols-[270px_minmax(0,1fr)] lg:items-start">
            {/* Left Sidebar */}
            <aside
              className={cn(
                "space-y-6 bg-transparent lg:sticky lg:top-24 lg:block lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:pr-2",
                filtersOpen ? "block" : "hidden",
              )}
            >
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-stone-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    updateShopSearch({ q: e.target.value, resetPage: true }, true);
                  }}
                  placeholder="Search appliances..."
                  className="w-full rounded-md border border-stone-300 bg-white/80 py-2.5 pr-3 pl-9 text-sm text-stone-900 placeholder:text-stone-400 outline-none focus:border-[#8B6B43] focus:bg-white focus:ring-2 focus:ring-[#8B6B43]/15"
                />
              </div>

              <div>
                <h2 className="border-b border-stone-300/80 pb-2 text-xs font-semibold tracking-[0.12em] text-stone-900 uppercase">
                  Filter by brand
                </h2>
                <ul className="mt-3 space-y-1 text-sm">
                  <li>
                    <button
                      type="button"
                      onClick={() => handleSelectBrand("ALL")}
                      className={cn(
                        "flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left transition-colors",
                        selectedBrand === "ALL"
                          ? "font-semibold text-[#8B6B43]"
                          : "font-medium text-stone-700 hover:text-stone-950",
                      )}
                    >
                      <span>All Brands</span>
                      <span className="text-xs text-stone-400">{products.length}</span>
                    </button>
                  </li>
                  {brands.map((brand) => (
                    <li key={brand.name}>
                      <button
                        type="button"
                        onClick={() => handleSelectBrand(brand.name)}
                        className={cn(
                          "flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-left tracking-wide uppercase transition-colors",
                          selectedBrand === brand.name
                            ? "font-semibold text-[#8B6B43]"
                            : "font-medium text-stone-700 hover:text-stone-950",
                        )}
                      >
                        <span className="truncate">{brand.name}</span>
                        <span className="shrink-0 text-xs font-normal text-stone-400">
                          {brand.count}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="border-b border-stone-300/80 pb-2 text-xs font-semibold tracking-[0.12em] text-stone-900 uppercase">
                  Browse by category
                </h2>
                <ul className="mt-3 space-y-1 text-sm">
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        updateShopSearch({ category: "ALL", resetPage: true });
                      }}
                      className={cn(
                        "flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left transition-colors",
                        selectedCategory === "ALL"
                          ? "font-semibold text-[#8B6B43]"
                          : "font-medium text-stone-700 hover:text-stone-950",
                      )}
                    >
                      <span>All Items</span>
                      <span className="text-xs text-stone-400">
                        {selectedBrand === "ALL"
                          ? products.length
                          : products.filter(
                              (p) => p.brand.trim().toUpperCase() === selectedBrand,
                            ).length}
                      </span>
                    </button>
                  </li>
                  {categories.map((cat) => (
                    <li key={cat.label}>
                      <button
                        type="button"
                        onClick={() => {
                          updateShopSearch({ category: cat.label, resetPage: true });
                        }}
                        className={cn(
                          "flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-left transition-colors",
                          selectedCategory.toLowerCase() === cat.label.toLowerCase()
                            ? "font-semibold text-[#8B6B43]"
                            : "font-medium text-stone-700 hover:text-stone-950",
                        )}
                      >
                        <span className="truncate">{cat.label}</span>
                        <span className="shrink-0 text-xs font-normal text-stone-400">
                          {cat.count}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* Main Catalog */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4">
                <p className="text-sm font-medium text-stone-700">
                  Showing{" "}
                  <span className="font-semibold text-stone-900">
                    {sortedList.length === 0 ? 0 : (currentPage - 1) * limit + 1}–
                    {Math.min(currentPage * limit, sortedList.length)}
                  </span>{" "}
                  of <span className="font-semibold text-stone-900">{sortedList.length}</span> items
                </p>
                <div className="flex items-center gap-3">
                  <select
                    aria-label="Items per page"
                    value={limit}
                    onChange={(e) => {
                      updateShopSearch({ limit: Number(e.target.value), resetPage: true });
                    }}
                    className="rounded-md border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-stone-800 outline-none focus:border-[#8B6B43]"
                  >
                    <option value={15}>Show 15 (5 rows)</option>
                    <option value={30}>Show 30 (10 rows)</option>
                    <option value={60}>Show 60 (20 rows)</option>
                  </select>
                  <select
                    aria-label="Sort items"
                    value={sortBy}
                    onChange={(e) => {
                      updateShopSearch({
                        sort: e.target.value as "popular" | "newest" | "az",
                        resetPage: true,
                      });
                    }}
                    className="rounded-md border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-stone-800 outline-none focus:border-[#8B6B43]"
                  >
                    <option value="popular">Popularity</option>
                    <option value="newest">Newest</option>
                    <option value="az">Name: A–Z</option>
                  </select>
                </div>
              </div>

              {filtered.length === 0 ? (
                <div className="mt-10 rounded-lg border border-border bg-card p-12 text-center">
                  <p className="font-serif text-2xl text-foreground">No appliances found</p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Try clearing your brand or category filters, or add new products from the Admin
                    panel.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      updateShopSearch({
                        brand: "ALL",
                        category: "ALL",
                        q: "",
                        resetPage: true,
                      });
                    }}
                    className="btn-uks mt-6"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <ul className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {filtered.map((item) => (
                    <ProductCard
                      key={item.id}
                      item={item}
                      onEnquire={(product, selectedFinish) =>
                        setEnquireProduct(
                          selectedFinish
                            ? { ...product, name: `${product.name} (${selectedFinish})` }
                            : product,
                        )
                      }
                    />
                  ))}
                </ul>
              )}

              {sortedList.length > 0 && (
                <nav
                  aria-label="Catalog pagination"
                  className="mt-10 flex flex-wrap items-center justify-center gap-2 border-t border-stone-200 pt-6"
                >
                  <button
                    type="button"
                    disabled={currentPage <= 1}
                    onClick={() => {
                      updateShopSearch({ page: Math.max(1, currentPage - 1) });
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="rounded-md border border-stone-300 bg-white px-3.5 py-2 text-xs font-medium text-stone-700 hover:bg-stone-100 disabled:opacity-40"
                  >
                    Prev
                  </button>
                  {pageNumbers.map((entry, idx) =>
                    entry === "ellipsis" ? (
                      <span key={`e-${idx}`} className="px-2 text-sm text-stone-500">
                        …
                      </span>
                    ) : (
                      <button
                        key={entry}
                        type="button"
                        onClick={() => {
                          updateShopSearch({ page: entry });
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className={cn(
                          "min-w-9 rounded-md px-3 py-2 text-xs font-semibold transition-colors",
                          entry === currentPage
                            ? "bg-[#161513] text-white"
                            : "border border-stone-300 bg-white text-stone-700 hover:bg-stone-100",
                        )}
                      >
                        {entry}
                      </button>
                    ),
                  )}
                  <button
                    type="button"
                    disabled={currentPage >= totalPages}
                    onClick={() => {
                      updateShopSearch({ page: Math.min(totalPages, currentPage + 1) });
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="rounded-md border border-stone-300 bg-white px-3.5 py-2 text-xs font-medium text-stone-700 hover:bg-stone-100 disabled:opacity-40"
                  >
                    Next
                  </button>
                </nav>
              )}
            </div>
          </div>
        </div>
      </section>

      {offers.length > 0 && (
        <section className="border-t border-border bg-cream py-20 lg:py-28">
          <div className={container}>
            <p className="eyebrow text-muted-foreground">Exclusive Offers</p>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl">
              Current <span className="text-gold italic">offers &amp; promotions.</span>
            </h2>
            <ul className="mt-10 grid gap-8 md:grid-cols-2">
              {offers.slice(0, 2).map((offer) => (
                <li key={offer.id} className="group border border-border bg-card">
                  <div className="aspect-[16/9] overflow-hidden">
                    <img
                      src={offer.image}
                      alt={offer.title}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-8">
                    <p className="eyebrow text-[0.6rem] text-gold-dark">{offer.badgeLabel}</p>
                    <h3 className="mt-3 text-3xl">{offer.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {offer.description}
                    </p>
                    <Link to="/contact" className="btn-uks mt-7">
                      {offer.buttonText} <span className="arrow">→</span>
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <ProductEnquiryDialog product={enquireProduct} onClose={() => setEnquireProduct(null)} />
    </>
  );
}

function ProductCard({
  item,
  onEnquire,
}: {
  item: Product;
  onEnquire: (item: Product, selectedFinish?: string) => void;
}) {
  const variants = item.variants ?? [];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeVariant = variants[selectedIdx];
  const displayImage = activeVariant?.image || item.mainImage;
  const finishText = activeVariant ? `${activeVariant.name} Finish` : item.subcategory;

  return (
    <li className="group flex flex-col justify-between rounded-md border border-stone-200 bg-white p-5 transition-shadow hover:shadow-md">
      <div>
        <Link
          to="/shop/product/$slug"
          params={{ slug: item.slug }}
          className="block aspect-[4/3] overflow-hidden rounded bg-[#FAF8F4]"
        >
          <img
            src={displayImage}
            alt={item.name}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        <p className="mt-4 text-[10px] font-semibold tracking-[0.14em] text-gold-dark uppercase">
          {item.brand}
        </p>
        <h3 className="mt-1 font-serif text-lg leading-snug text-stone-900">
          <Link
            to="/shop/product/$slug"
            params={{ slug: item.slug }}
            className="hover:text-gold-dark"
          >
            {item.name}
          </Link>
        </h3>
        {finishText && <p className="mt-0.5 text-xs text-stone-500">{finishText}</p>}

        {variants.length > 0 ? (
          <div className="mt-3 rounded border border-stone-200/80 bg-[#FAF8F4] p-3">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="text-[10px] font-semibold tracking-[0.12em] text-stone-500 uppercase">
                FINISH:
              </span>
              <span className="font-semibold text-stone-900">{activeVariant?.name}</span>
            </div>
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              {variants.map((variant, idx) => (
                <button
                  key={variant.id}
                  type="button"
                  title={variant.name}
                  aria-label={`Select ${variant.name} finish`}
                  onClick={() => setSelectedIdx(idx)}
                  className={cn(
                    "size-5 rounded-full border border-black/15 transition-transform",
                    idx === selectedIdx
                      ? "scale-110 ring-2 ring-[#b59363] ring-offset-2"
                      : "hover:scale-105",
                  )}
                  style={{ backgroundColor: variant.color }}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-3 rounded border border-stone-200/80 bg-[#FAF8F4] p-3">
            <p className="text-[9px] font-semibold tracking-[0.14em] text-stone-500 uppercase">
              OVERVIEW:
            </p>
            <p className="mt-1 line-clamp-2 text-xs leading-5 text-stone-700">{item.description}</p>
          </div>
        )}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2.5">
        <Link
          to="/shop/product/$slug"
          params={{ slug: item.slug }}
          className="inline-flex items-center justify-center rounded border border-stone-900 px-3 py-2 text-[10px] font-semibold tracking-[0.14em] text-stone-900 uppercase transition-colors hover:bg-stone-100"
        >
          DETAILS
        </Link>
        <button
          type="button"
          onClick={() => onEnquire(item, activeVariant?.name)}
          className="inline-flex items-center justify-center rounded bg-[#161513] px-3 py-2 text-[10px] font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#2c2a26]"
        >
          ENQUIRE
        </button>
      </div>
    </li>
  );
}

function ProductEnquiryDialog({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [contactMethod, setContactMethod] = useState<"email" | "whatsapp">("email");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!product) return;
    setSubmitting(true);
    try {
      await submitProductInquiry({
        data: {
          fullName,
          email,
          phone,
          contactMethod,
          productName: product.name,
          message:
            message.trim() || `I would like more information and pricing for ${product.name}.`,
        },
      });
      toast.success("Enquiry sent! Our team will be in touch shortly.");
      setFullName("");
      setEmail("");
      setPhone("");
      setMessage("");
      onClose();
    } catch {
      toast.error("Please check all required fields and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={Boolean(product)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-lg bg-white">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">Enquire about {product?.name}</DialogTitle>
          <DialogDescription>
            Submit your details and our Ruislip showroom team will advise on finishes, fitting and
            availability.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="mt-2 space-y-4">
          <input
            type="text"
            required
            placeholder="Full Name *"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded border border-border px-3 py-2 text-sm outline-none focus:border-foreground"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="email"
              required
              placeholder="Email Address *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded border border-border px-3 py-2 text-sm outline-none focus:border-foreground"
            />
            <input
              type="tel"
              required
              placeholder="Phone Number *"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded border border-border px-3 py-2 text-sm outline-none focus:border-foreground"
            />
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="text-muted-foreground">Preferred contact:</span>
            <label className="flex items-center gap-1.5">
              <input
                type="radio"
                checked={contactMethod === "email"}
                onChange={() => setContactMethod("email")}
              />
              Email
            </label>
            <label className="flex items-center gap-1.5">
              <input
                type="radio"
                checked={contactMethod === "whatsapp"}
                onChange={() => setContactMethod("whatsapp")}
              />
              WhatsApp
            </label>
          </div>
          <textarea
            rows={3}
            placeholder="Tell us about your project or questions..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded border border-border px-3 py-2 text-sm outline-none focus:border-foreground"
          />
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded bg-[#161513] px-4 py-2.5 text-xs font-medium tracking-[0.14em] text-white uppercase hover:bg-[#2c2a26] disabled:opacity-60"
          >
            {submitting ? "Sending..." : "Send Product Enquiry →"}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
