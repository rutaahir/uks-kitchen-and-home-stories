import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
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
}: {
  total: number;
  activeIndex: number;
  onPrev: () => void;
  onNext: () => void;
  onSelect: (index: number) => void;
  label: string;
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
              idx === activeIndex ? "w-6 bg-gold" : "w-1.5 bg-stone-300 hover:bg-stone-400",
            )}
          />
        ))}
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onPrev}
          aria-label={`Previous ${label}`}
          className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-white text-foreground transition-colors hover:border-gold hover:text-gold-dark"
        >
          <ChevronLeft className="size-4" />
        </button>
        <button
          type="button"
          onClick={onNext}
          aria-label={`Next ${label}`}
          className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-white text-foreground transition-colors hover:border-gold hover:text-gold-dark"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  );
}

function OfferActionLink({ link, text }: { link: string; text: string }) {
  const isExternal = /^https?:\/\//i.test(link);
  if (isExternal) {
    return (
      <a href={link} target="_blank" rel="noopener noreferrer" className="btn-uks mt-7">
        {text} <span className="arrow">→</span>
      </a>
    );
  }
  return (
    <Link to={(link || "/contact") as "/shop" | "/contact"} className="btn-uks mt-7">
      {text} <span className="arrow">→</span>
    </Link>
  );
}

/** Home page Offers & Featured Offer Appliances section with auto-rotation. */
export function HomeOffersShowcase({
  offers,
  products,
}: {
  offers: OfferCard[];
  products: Product[];
}) {
  const [enquireProduct, setEnquireProduct] = useState<Product | null>(null);

  const offerWindow = useRotatingWindow(offers, 3, 5500);
  const featuredProducts = useMemo(
    () => products.filter((p) => p.featuredInOffers),
    [products],
  );
  const productWindow = useRotatingWindow(featuredProducts, 5, 5000);

  if (offers.length === 0 && featuredProducts.length === 0) {
    return null;
  }

  return (
    <section className="bg-cream pb-24 lg:pb-36">
      <div className={container}>
        {offers.length > 0 && (
          <div {...offerWindow.pauseHandlers}>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <FadeUp>
                  <p className="eyebrow text-muted-foreground">Exclusive Offers</p>
                </FadeUp>
                <RevealHeading
                  parts={[{ text: "Current" }, { text: "offers & promotions.", accent: true }]}
                  className="mt-5 text-4xl md:text-5xl"
                />
              </div>

              {offerWindow.canRotate && (
                <CarouselControls
                  total={offers.length}
                  activeIndex={offerWindow.startIndex}
                  onPrev={offerWindow.prev}
                  onNext={offerWindow.next}
                  onSelect={offerWindow.goTo}
                  label="offers"
                />
              )}
            </div>

            <ul
              className={cn(
                "mt-12 grid gap-8",
                offers.length === 1
                  ? "max-w-2xl grid-cols-1"
                  : offers.length === 2
                    ? "grid-cols-1 md:grid-cols-2"
                    : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
              )}
            >
              {offerWindow.visibleItems.map((offer, i) => (
                <motion.li
                  key={`${offer.id}-${offerWindow.startIndex}`}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex h-full flex-col border border-border bg-card"
                >
                  <div className="relative">
                    <RevealImage
                      photo={{ src: offer.image, alt: offer.title, width: 1024, height: 576 }}
                      delay={0}
                      zoomOnHover
                      className="aspect-[16/9]"
                    />
                    <span className="eyebrow absolute top-5 left-5 bg-gold px-3 py-1.5 text-[0.6rem] text-on-image">
                      {offer.badgeLabel}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-7 lg:p-8">
                    <div>
                      <h3 className="text-2xl lg:text-3xl">{offer.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-muted-foreground">
                        {offer.description}
                      </p>
                    </div>
                    <div>
                      <OfferActionLink link={offer.buttonLink} text={offer.buttonText} />
                    </div>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        )}

        {featuredProducts.length > 0 && (
          <div
            {...productWindow.pauseHandlers}
            className={cn(offers.length > 0 && "mt-20 border-t border-border pt-16")}
          >
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <FadeUp>
                  <p className="eyebrow text-muted-foreground">Featured Offer Appliances</p>
                </FadeUp>
                <RevealHeading
                  parts={[{ text: "Selected" }, { text: "appliance offers.", accent: true }]}
                  className="mt-4 text-3xl md:text-4xl"
                />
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
                  />
                )}
                <Link to="/shop" className="btn-uks">
                  View All Appliances <span className="arrow">→</span>
                </Link>
              </div>
            </div>

            <motion.ul
              key={productWindow.startIndex}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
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
        )}
      </div>

      <ProductEnquiryDialog product={enquireProduct} onClose={() => setEnquireProduct(null)} />
    </section>
  );
}
