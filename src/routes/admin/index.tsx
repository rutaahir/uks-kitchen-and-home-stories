import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import { deleteAdminProduct, listAdminProducts } from "@/lib/admin.functions";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/")({
  loader: () => listAdminProducts(),
  head: () => ({
    meta: [{ title: "Product Catalog — UKS Admin" }],
  }),
  component: AdminProductsPage,
});

const PAGE_SIZE = 30;

function AdminProductsPage() {
  const products = Route.useLoaderData();
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [brandFilter, setBrandFilter] = useState("ALL");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [page, setPage] = useState(1);

  const brands = useMemo(
    () => Array.from(new Set(products.map((p) => p.brand).filter(Boolean))).sort(),
    [products],
  );
  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.subcategory).filter(Boolean))).sort(),
    [products],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (brandFilter !== "ALL" && p.brand !== brandFilter) return false;
      if (categoryFilter !== "ALL" && p.subcategory !== categoryFilter) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q)
      );
    });
  }, [products, search, brandFilter, categoryFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, currentPage]);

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

  async function handleDelete(id: string, name: string) {
    if (!window.confirm(`Delete "${name}"?`)) return;
    await deleteAdminProduct({ data: { id } });
    toast.success("Product deleted");
    await router.invalidate();
  }

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-5">
        <div>
          <h1 className="font-serif text-3xl font-medium text-stone-900">Product Catalog</h1>
          <p className="mt-1 text-sm text-stone-600">
            Showing{" "}
            {filtered.length === 0
              ? 0
              : `${(currentPage - 1) * PAGE_SIZE + 1}–${Math.min(
                  currentPage * PAGE_SIZE,
                  filtered.length,
                )}`}{" "}
            of {filtered.length} products ({products.length} total)
          </p>
        </div>
        <Link
          to="/admin/products/new"
          className="inline-flex items-center gap-2 rounded-lg bg-[#8B6B43] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-white uppercase shadow-xs transition-colors hover:bg-[#755835]"
        >
          <Plus className="size-4" />
          ADD PRODUCT
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-stone-200 bg-white p-4 shadow-2xs">
        <div className="relative min-w-[240px] flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search products by name or description..."
            className="w-full rounded-lg border border-stone-300 bg-stone-50/50 py-2.5 pr-4 pl-10 text-sm text-stone-900 placeholder:text-stone-400 outline-none focus:border-[#8B6B43] focus:bg-white focus:ring-2 focus:ring-[#8B6B43]/15"
          />
        </div>
        <select
          aria-label="Filter by brand"
          value={brandFilter}
          onChange={(e) => {
            setBrandFilter(e.target.value);
            setPage(1);
          }}
          className="rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-xs font-medium text-stone-800 outline-none focus:border-[#8B6B43]"
        >
          <option value="ALL">All Brands</option>
          {brands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
        <select
          aria-label="Filter by category"
          value={categoryFilter}
          onChange={(e) => {
            setCategoryFilter(e.target.value);
            setPage(1);
          }}
          className="rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-xs font-medium text-stone-800 outline-none focus:border-[#8B6B43]"
        >
          <option value="ALL">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-stone-200 bg-stone-50 text-[11px] font-semibold tracking-[0.12em] text-stone-600 uppercase">
              <tr>
                <th className="px-5 py-3.5">IMAGE</th>
                <th className="px-5 py-3.5">TITLE &amp; DESCRIPTION</th>
                <th className="px-5 py-3.5">BRAND</th>
                <th className="px-5 py-3.5">SUBCATEGORY</th>
                <th className="px-5 py-3.5">STATUS</th>
                <th className="px-5 py-3.5 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-sm text-stone-500">
                    No products match your filters.
                  </td>
                </tr>
              ) : (
                paginated.map((product) => (
                  <tr key={product.id} className="transition-colors hover:bg-stone-50/80">
                    <td className="px-5 py-3.5">
                      <img
                        src={product.mainImage}
                        alt={product.name}
                        className="size-12 rounded-md border border-stone-200 object-cover"
                      />
                    </td>
                    <td className="max-w-lg px-5 py-3.5">
                      <p className="font-semibold text-stone-900">{product.name}</p>
                      <p className="mt-0.5 line-clamp-1 text-xs text-stone-600">
                        {product.description}
                      </p>
                    </td>
                    <td className="px-5 py-3.5 text-xs font-semibold tracking-wider text-stone-700 uppercase">
                      {product.brand}
                    </td>
                    <td className="px-5 py-3.5 text-xs font-medium text-stone-600">
                      {product.subcategory || "—"}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={cn(
                          "inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold",
                          product.active
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-stone-200 text-stone-700",
                        )}
                      >
                        {product.active ? "Active" : "Archived"}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <Link
                          to="/admin/products/$id"
                          params={{ id: product.id }}
                          aria-label={`Edit ${product.name}`}
                          className="rounded-md p-2 text-stone-600 hover:bg-stone-100 hover:text-stone-900"
                        >
                          <Pencil className="size-4" />
                        </Link>
                        <button
                          type="button"
                          aria-label={`Delete ${product.name}`}
                          onClick={() => handleDelete(product.id, product.name)}
                          className="rounded-md p-2 text-stone-500 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {totalPages > 1 && (
        <nav
          aria-label="Admin catalog pagination"
          className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-stone-200 bg-white px-5 py-3.5 shadow-2xs"
        >
          <p className="text-xs font-medium text-stone-600">
            Page {currentPage} of {totalPages}
          </p>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => {
                setPage((p) => Math.max(1, p - 1));
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="rounded-md border border-stone-300 bg-white px-3.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 disabled:opacity-40"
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
                    setPage(entry);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={cn(
                    "min-w-8 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors",
                    entry === currentPage
                      ? "bg-[#8B6B43] text-white"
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
                setPage((p) => Math.min(totalPages, p + 1));
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="rounded-md border border-stone-300 bg-white px-3.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
