import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useMemo, useState } from "react";

import { FadeUp, RevealHeading, RevealImage } from "@/components/site/motion";
import { ProductCard, ProductEnquiryDialog } from "@/components/site/ProductCard";
import { container } from "@/components/site/Sections";
import type { OfferCard, Product } from "@/lib/admin-store.server";
import { cn } from "@/lib/utils";

/**
 * Maintains a sliding, auto-rotating window over `items` when `items.length > windowSize`.
 * Automatically pauses on hover or focus so visitors can read and interact comfortably.
 */
function useRotatingWindow<T>(items: T[], windowSize: number, intervalMs: number) {
  const [startIndex, setStartIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = items.length;
  const canRotate = total > windowSize;

  useEffect(() => {
    setStartIndex((prev) => (total === 0 ? 0 : prev % total));
  }, [total]);

  const next = useCallback(() => {
    if (!canRotate) return;
    setStartIndex((prev) => (prev + 1) % total);
  }, [canRotate, total]);

  const prev = useCallback(() => {
    if (!canRotate) return;
    setStartIndex((prev) => (prev - 1 + total) % total);
  }, [canRotate, total]);

  useEffect(() => {
    if (!canRotate || paused) return;
    const id = window.setInterval(() => {
      if (!document.hidden) {
        setStartIndex((prev) => (prev + 1) % total);
      }
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [canRotate, paused, total, intervalMs]);

  const visibleItems = useMemo(() => {
    if (!canRotate) return items;
    return Array.from({ length: windowSize }, (_, offset) => items[(startIndex + offset) % total]!);
  }, [canRotate, items, startIndex, total, windowSize]);

  const pauseHandlers = {
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocusCapture: () => setPaused(true),
    onBlurCapture: () => setPaused(false),
  };

  return {
    visibleItems,
    startIndex,
    canRotate,
    next,
    prev,
    goTo: (index: number) => setStartIndex(index % Math.max(1, total)),
    pauseHandlers,
  };
}

function CarouselControls({
  total,
  activeIndex,
  onPrev,
  onNext,
  onSelect,
  label,
  tone = "light",
}: {
  total: number;
  activeIndex: number;
  onPrev: () => void;
  onNext: () => void;
  onSelect: (index: number) => void;
  label: string;
  tone?: "light" | "dark";
}) {
  return (
    <div className="flex items-center gap-4" aria-label={label}>
      <div className="hidden items-center gap-1.5 sm:flex">
        {Array.from({ length: total }, (_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => onSelect(idx)}
            aria-label={`Show slide ${idx + 1}`}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              idx === activeIndex
                ? "w-6 bg-[#c9a567]"
                : tone === "dark"
                  ? "w-1.5 bg-white/25 hover:bg-white/45"
                  : "w-1.5 bg-stone-300 hover:bg-stone-400",
            )}
          />
        ))}
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onPrev}
          aria-label={`Previous ${label}`}
          className={cn(
            "inline-flex size-9 items-center justify-center rounded-full border transition-colors",
            tone === "dark"
              ? "border-white/20 bg-white/5 text-white hover:border-[#c9a567] hover:bg-white/10 hover:text-[#e6c98e]"
              : "border-stone-300 bg-white text-foreground hover:border-[#8B6B43] hover:text-[#8B6B43]",
          )}
        >
          <ChevronLeft className="size-4" />
        </button>
        <button
          type="button"
          onClick={onNext}
          aria-label={`Next ${label}`}
          className={cn(
            "inline-flex size-9 items-center justify-center rounded-full border transition-colors",
            tone === "dark"
              ? "border-white/20 bg-white/5 text-white hover:border-[#c9a567] hover:bg-white/10 hover:text-[#e6c98e]"
              : "border-stone-300 bg-white text-foreground hover:border-[#8B6B43] hover:text-[#8B6B43]",
          )}
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  );
}

function OfferActionLink({ link, text }: { link: string; text: string }) {
  const isExternal = /^https?:\/\//i.test(link);
  const className =
    "mt-7 inline-flex items-center gap-3 border border-[#c9a567]/70 bg-[#c9a567]/10 px-6 py-3 text-[11px] font-medium tracking-[0.18em] text-[#f3dfb3] uppercase transition-all duration-300 hover:border-[#f3dfb3] hover:bg-[#c9a567] hover:text-[#161412]";

  if (isExternal) {
    return (
      <a href={link} target="_blank" rel="noopener noreferrer" className={className}>
        {text} <span>→</span>
      </a>
    );
  }
  return (
    <Link to={(link || "/contact") as "/shop" | "/contact"} className={className}>
      {text} <span>→</span>
    </Link>
  );
}

/**
 * Highlighted Home page Offers & Selected Appliance Offers showcase.
 * - Dark obsidian/gold editorial band for Current offers & promotions.
 * - Warm champagne showroom band for Selected appliance offers (4-per-row).
 */
export function HomeOffersShowcase({
  offers,
  products,
}: {
  offers: OfferCard[];
  products: Product[];
}) {
  const [enquireProduct, setEnquireProduct] = useState<Product | null>(null);

  const offerWindow = useRotatingWindow(offers, 3, 4500);
  const featuredProducts = useMemo(
    () => products.filter((p) => p.featuredInOffers),
    [products],
  );
  const productWindow = useRotatingWindow(featuredProducts, 4, 4000);

  if (offers.length === 0 && featuredProducts.length === 0) {
    return null;
  }

  return (
    <div id="home-offers">
      {offers.length > 0 && (
        <section
          className="relative isolate overflow-hidden border-y border-[#c9a567]/30 bg-[#161412] py-20 text-white lg:py-28"
        >
          {/* Subtle luxury warm-gold ambient spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-40 -z-10 mx-auto h-96 max-w-4xl rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,165,103,0.18)_0%,rgba(22,20,18,0)_70%)] blur-2xl"
          />

          <div className={container}>
            <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/10 pb-8">
              <div>
                <FadeUp>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#c9a567]/40 bg-[#c9a567]/10 px-3.5 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#e6c98e] uppercase">
                    <span className="size-1.5 rounded-full bg-[#e6c98e] animate-pulse" />
                    Showroom Exclusives
                  </span>
                </FadeUp>
                <RevealHeading
                  parts={[{ text: "Current" }, { text: "offers & promotions.", accent: true }]}
                  className="mt-5 text-4xl text-white md:text-5xl"
                />
                <p className="mt-3 max-w-xl text-sm leading-6 text-stone-300">
                  Bespoke seasonal privileges and curated showroom packages available for a limited
                  time.
                </p>
              </div>

              {offerWindow.canRotate && (
                <CarouselControls
                  total={offers.length}
                  activeIndex={offerWindow.startIndex}
                  onPrev={offerWindow.prev}
                  onNext={offerWindow.next}
                  onSelect={offerWindow.goTo}
                  label="offers"
                  tone="dark"
                />
              )}
            </div>

            <div className="mt-12 overflow-hidden" {...offerWindow.pauseHandlers}>
              <motion.ul
                key={offerWindow.startIndex}
                initial={{ opacity: 0.25, x: 64 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "grid gap-8",
                  offers.length === 1
                    ? "max-w-2xl grid-cols-1"
                    : offers.length === 2
                      ? "grid-cols-1 md:grid-cols-2"
                      : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
                )}
              >
                {offerWindow.visibleItems.map((offer) => (
                  <li
                    key={offer.id}
                    className="group flex h-full flex-col overflow-hidden border border-[#c9a567]/25 bg-[#1e1b18] transition-all duration-500 hover:border-[#c9a567]/65 hover:shadow-[0_28px_60px_-24px_rgba(201,165,103,0.28)]"
                  >
                    <div className="relative">
                      <RevealImage
                        photo={{ src: offer.image, alt: offer.title, width: 1024, height: 576 }}
                        delay={0}
                        zoomOnHover
                        className="aspect-[16/9]"
                      />
                      <span className="eyebrow absolute top-5 left-5 bg-[#c9a567] px-3.5 py-1.5 text-[0.6rem] font-semibold text-[#161412] shadow-md">
                        {offer.badgeLabel}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-7 lg:p-8">
                      <div>
                        <h3 className="text-2xl text-white lg:text-3xl">{offer.title}</h3>
                        <p className="mt-3 text-sm leading-6 text-stone-300">{offer.description}</p>
                      </div>
                      <div>
                        <OfferActionLink link={offer.buttonLink} text={offer.buttonText} />
                      </div>
                    </div>
                  </li>
                ))}
              </motion.ul>
            </div>
          </div>
        </section>
      )}

      {featuredProducts.length > 0 && (
        <section
          id="selected-appliance-offers"
          className="relative isolate scroll-mt-20 overflow-hidden border-b border-[#c9a567]/30 bg-[#1B1815] py-20 text-white lg:py-28"
        >
          {/* Subtle warm-gold spotlight behind featured appliance cards */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 mx-auto h-96 max-w-5xl bg-[radial-gradient(ellipse_at_top,rgba(201,165,103,0.16)_0%,rgba(27,24,21,0)_70%)] blur-2xl"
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
                <p className="mt-2.5 max-w-xl text-sm leading-6 text-stone-300">
                  Handpicked flagship appliances with special showroom pricing and consultation
                  privileges.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                {productWindow.canRotate && (
                  <CarouselControls
                    total={featuredProducts.length}
                    activeIndex={productWindow.startIndex}
                    onPrev={productWindow.prev}
                    onNext={productWindow.next}
                    onSelect={productWindow.goTo}
                    label="featured appliances"
                    tone="dark"
                  />
                )}
                <Link
                  to="/offers"
                  className="inline-flex items-center gap-3 border border-[#c9a567]/70 bg-[#c9a567]/10 px-6 py-3 text-[11px] font-medium tracking-[0.18em] text-[#f3dfb3] uppercase transition-all duration-300 hover:border-[#f3dfb3] hover:bg-[#c9a567] hover:text-[#161412]"
                >
                  View All Offers <span>→</span>
                </Link>
              </div>
            </div>

            <div className="mt-10 overflow-hidden" {...productWindow.pauseHandlers}>
              <motion.ul
                key={productWindow.startIndex}
                initial={{ opacity: 0.25, x: 64 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 [&>li]:border-[#c9a567]/30 [&>li]:shadow-[0_24px_50px_-20px_rgba(0,0,0,0.65)]"
              >
                {productWindow.visibleItems.map((item) => (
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
              </motion.ul>
            </div>
          </div>
        </section>
      )}

      <ProductEnquiryDialog product={enquireProduct} onClose={() => setEnquireProduct(null)} />
    </div>
  );
}
