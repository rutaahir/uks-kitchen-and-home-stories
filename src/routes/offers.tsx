import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { useMemo, useState } from "react";

import { FadeUp, RevealHeading } from "@/components/site/motion";
import { ProductCard, ProductEnquiryDialog } from "@/components/site/ProductCard";
import { container } from "@/components/site/Sections";
import { getPublicCatalog } from "@/lib/admin.functions";
import type { Product } from "@/lib/admin-store.server";
import { cn } from "@/lib/utils";

const ITEMS_PER_PAGE = 12; // 3 rows × 4 products per row

export const Route = createFileRoute("/offers")({
  loader: () => getPublicCatalog(),
  head: () => ({
    meta: [
      { title: "Selected Appliance Offers — UKS Interiors" },
      {
        name: "description",
        content:
          "Explore all selected appliance offers with special showroom pricing and consultation privileges at UKS Interiors.",
      },
    ],
  }),
  component: OffersPage,
});

function OffersPage() {
  const { products } = Route.useLoaderData();
  const [enquireProduct, setEnquireProduct] = useState<Product | null>(null);
  const [page, setPage] = useState(1);

  const featuredProducts = useMemo(
    () => products.filter((p) => p.featuredInOffers),
    [products],
  );

  const totalPages = Math.max(1, Math.ceil(featuredProducts.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return featuredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [featuredProducts, currentPage]);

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

  function goToPage(nextPage: number) {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <>
      {/* Selected Appliance Offers (only) */}
      <section className="relative isolate min-h-[75vh] overflow-hidden bg-[#1B1815] pt-36 pb-24 text-white lg:pt-44 lg:pb-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-24 -z-10 mx-auto h-96 max-w-5xl rounded-full bg-[radial-gradient(ellipse_at_top,rgba(201,165,103,0.18)_0%,rgba(27,24,21,0)_70%)] blur-2xl"
        />

        <div className={container}>
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/10 pb-8">
            <div>
              <FadeUp>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#c9a567]/40 bg-[#c9a567]/10 px-3.5 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#e6c98e] uppercase">
                  <Sparkles className="size-3 text-[#e6c98e]" />
                  Featured Offer Appliances
                </span>
              </FadeUp>
              <RevealHeading
                parts={[{ text: "Selected" }, { text: "appliance offers.", accent: true }]}
                className="mt-4 text-4xl text-white md:text-5xl"
              />
              <p className="mt-3 max-w-xl text-sm leading-6 text-stone-300">
                Handpicked flagship appliances with special showroom pricing and consultation
                privileges.
              </p>
            </div>

            <Link
              to="/shop"
              className="inline-flex items-center gap-3 border border-[#c9a567]/70 bg-[#c9a567]/10 px-6 py-3 text-[11px] font-medium tracking-[0.18em] text-[#f3dfb3] uppercase transition-all duration-300 hover:border-[#f3dfb3] hover:bg-[#c9a567] hover:text-[#161412]"
            >
              Browse Full Catalog <span>→</span>
            </Link>
          </div>

          {featuredProducts.length === 0 ? (
            <div className="mt-12 rounded-lg border border-white/10 bg-[#231f1b] p-12 text-center">
              <p className="font-serif text-2xl text-white">No selected appliance offers yet</p>
              <p className="mt-2 text-sm text-stone-400">
                Explore our full appliance collection or contact our showroom for current pricing.
              </p>
            </div>
          ) : (
            <>
              <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 [&>li]:border-[#c9a567]/30 [&>li]:shadow-[0_24px_50px_-20px_rgba(0,0,0,0.65)]">
                {paginatedProducts.map((item) => (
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

              {totalPages > 1 && (
                <nav
                  aria-label="Selected appliance offers pagination"
                  className="mt-12 flex flex-wrap items-center justify-center gap-2 border-t border-white/10 pt-8"
                >
                  <button
                    type="button"
                    disabled={currentPage <= 1}
                    onClick={() => goToPage(Math.max(1, currentPage - 1))}
                    className="rounded border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium text-stone-200 transition-colors hover:border-[#c9a567] hover:text-[#f3dfb3] disabled:opacity-40"
                  >
                    Prev
                  </button>
                  {pageNumbers.map((entry, idx) =>
                    entry === "ellipsis" ? (
                      <span key={`e-${idx}`} className="px-2 text-sm text-stone-400">
                        …
                      </span>
                    ) : (
                      <button
                        key={entry}
                        type="button"
                        onClick={() => goToPage(entry)}
                        className={cn(
                          "min-w-9 rounded px-3 py-2 text-xs font-semibold transition-colors",
                          entry === currentPage
                            ? "bg-[#c9a567] text-[#161412]"
                            : "border border-white/20 bg-white/5 text-stone-200 hover:border-[#c9a567] hover:text-[#f3dfb3]",
                        )}
                      >
                        {entry}
                      </button>
                    ),
                  )}
                  <button
                    type="button"
                    disabled={currentPage >= totalPages}
                    onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
                    className="rounded border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium text-stone-200 transition-colors hover:border-[#c9a567] hover:text-[#f3dfb3] disabled:opacity-40"
                  >
                    Next
                  </button>
                </nav>
              )}
            </>
          )}
        </div>
      </section>

      <ProductEnquiryDialog product={enquireProduct} onClose={() => setEnquireProduct(null)} />
    </>
  );
}
