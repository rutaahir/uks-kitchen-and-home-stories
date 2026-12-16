import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import {
  ArrowUp,
  BedDouble,
  ChevronDown,
  LayoutGrid,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  ShoppingBag,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { contact } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const LOGO_SRC = "/images/uks-logo.png";

/** Cream curtain with the logo that lifts away once, on the first page load. */
export function IntroCurtain() {
  useEffect(() => {
    const id = window.setTimeout(() => document.documentElement.classList.add("intro-done"), 2400);
    return () => window.clearTimeout(id);
  }, []);
  return (
    <div className="uks-loader" aria-hidden="true">
      <img src={LOGO_SRC} alt="" width={631} height={250} className="logo-dark h-14 w-auto" />
      <span />
    </div>
  );
}

/** Thin gold line along the top that fills as the page is read. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gold"
      style={{ scaleX }}
    />
  );
}

type TabKey = "kitchen" | "bedroom" | "product";

const TABS: { key: TabKey; label: string; icon: typeof LayoutGrid }[] = [
  { key: "kitchen", label: "KITCHEN", icon: LayoutGrid },
  { key: "bedroom", label: "BEDROOM", icon: BedDouble },
  { key: "product", label: "PRODUCT", icon: ShoppingBag },
];

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setActiveTab(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setActiveTab(null);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="fixed right-6 bottom-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="w-[340px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-stone-200 bg-white p-4 shadow-2xl"
          >
            {/* 3 Category Tabs */}
            <div className="grid grid-cols-3 gap-2">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab((prev) => (prev === tab.key ? null : tab.key))}
                    className={cn(
                      "flex flex-col items-center justify-center gap-1 rounded-lg border px-2 py-2.5 text-[10px] font-semibold tracking-[0.1em] uppercase transition-all",
                      active
                        ? "border-[#B8986A] bg-[#B8986A] text-white shadow-xs"
                        : "border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100",
                    )}
                  >
                    <Icon className="size-4" strokeWidth={1.6} />
                    <span>{tab.label}</span>
                    <ChevronDown
                      className={cn("size-3 transition-transform", active && "rotate-180")}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Tab Links (only shown when a category option is clicked) */}
            {activeTab && (
              <div className="mt-3 max-h-44 overflow-y-auto rounded-lg border border-stone-200 bg-[#FAF8F4] p-2">
                {activeTab === "kitchen" && (
                  <ul className="space-y-0.5 text-xs">
                    <li>
                      <Link
                        to="/kitchens"
                        onClick={() => setOpen(false)}
                        className="block rounded px-3 py-2 font-medium text-stone-800 hover:bg-white hover:text-[#8B6B43]"
                      >
                        All Kitchens
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/kitchens/$brand"
                        params={{ brand: "leicht" }}
                        onClick={() => setOpen(false)}
                        className="block rounded px-3 py-2 font-medium text-stone-800 hover:bg-white hover:text-[#8B6B43]"
                      >
                        Leicht Kitchens
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/kitchens/$brand"
                        params={{ brand: "keller" }}
                        onClick={() => setOpen(false)}
                        className="block rounded px-3 py-2 font-medium text-stone-800 hover:bg-white hover:text-[#8B6B43]"
                      >
                        Keller Kitchens
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/kitchens/$brand"
                        params={{ brand: "novacucina" }}
                        onClick={() => setOpen(false)}
                        className="block rounded px-3 py-2 font-medium text-stone-800 hover:bg-white hover:text-[#8B6B43]"
                      >
                        Novacucina Kitchens
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/kitchens/$brand"
                        params={{ brand: "bespoke-traditional" }}
                        onClick={() => setOpen(false)}
                        className="block rounded px-3 py-2 font-medium text-stone-800 hover:bg-white hover:text-[#8B6B43]"
                      >
                        Bespoke Traditional Kitchens
                      </Link>
                    </li>
                  </ul>
                )}

                {activeTab === "bedroom" && (
                  <ul className="space-y-0.5 text-xs">
                    <li>
                      <Link
                        to="/bedrooms/wardrobes"
                        onClick={() => setOpen(false)}
                        className="block rounded px-3 py-2 font-medium text-stone-800 hover:bg-white hover:text-[#8B6B43]"
                      >
                        Wardrobes Overview
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/bedrooms/wardrobes/$category"
                        params={{ category: "hinged-doors" }}
                        onClick={() => setOpen(false)}
                        className="block rounded px-3 py-2 font-medium text-stone-800 hover:bg-white hover:text-[#8B6B43]"
                      >
                        Hinged Doors
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/bedrooms/wardrobes/$category"
                        params={{ category: "sliding-doors" }}
                        onClick={() => setOpen(false)}
                        className="block rounded px-3 py-2 font-medium text-stone-800 hover:bg-white hover:text-[#8B6B43]"
                      >
                        Sliding Doors
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/bedrooms/wardrobes/$category"
                        params={{ category: "flush-sliding" }}
                        onClick={() => setOpen(false)}
                        className="block rounded px-3 py-2 font-medium text-stone-800 hover:bg-white hover:text-[#8B6B43]"
                      >
                        Flush Sliding Wardrobes
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/bedrooms/wardrobes/$category"
                        params={{ category: "walk-in" }}
                        onClick={() => setOpen(false)}
                        className="block rounded px-3 py-2 font-medium text-stone-800 hover:bg-white hover:text-[#8B6B43]"
                      >
                        Walk-In Wardrobes
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/bedrooms/wardrobes/$category"
                        params={{ category: "accessories" }}
                        onClick={() => setOpen(false)}
                        className="block rounded px-3 py-2 font-medium text-stone-800 hover:bg-white hover:text-[#8B6B43]"
                      >
                        Wardrobe Accessories
                      </Link>
                    </li>
                  </ul>
                )}

                {activeTab === "product" && (
                  <ul className="space-y-0.5 text-xs">
                    <li>
                      <Link
                        to="/shop"
                        onClick={() => setOpen(false)}
                        className="block rounded px-3 py-2 font-medium text-stone-800 hover:bg-white hover:text-[#8B6B43]"
                      >
                        Shop Overview
                      </Link>
                    </li>
                    {["Miele", "Bora", "Siemens", "Quooker", "Falmec"].map((b) => (
                      <li key={b}>
                        <Link
                          to="/shop"
                          onClick={() => setOpen(false)}
                          className="block rounded px-3 py-2 font-medium text-stone-800 hover:bg-white hover:text-[#8B6B43]"
                        >
                          {b} Appliances
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {/* Let's Talk */}
            <div className="mt-4 border-t border-stone-200 pt-3.5">
              <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.14em] text-stone-500 uppercase">
                <MessageSquare className="size-3 text-[#8B6B43]" />
                LET&apos;S TALK
              </p>

              <div className="mt-2.5 space-y-2 text-xs text-stone-700">
                <div className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 size-3.5 shrink-0 text-[#8B6B43]" />
                  <div>
                    <p className="font-semibold text-stone-900">Phone</p>
                    <p className="text-[11px] text-stone-600">
                      Office: {contact.phones[0]?.label} · Mobile: {contact.phones[1]?.label}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 size-3.5 shrink-0 text-[#8B6B43]" />
                  <div>
                    <p className="font-semibold text-stone-900">Email</p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-[11px] text-stone-600 hover:text-stone-900"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 size-3.5 shrink-0 text-[#8B6B43]" />
                  <div>
                    <p className="font-semibold text-stone-900">Address</p>
                    <p className="text-[11px] text-stone-600">
                      {contact.street}, {contact.town}
                    </p>
                  </div>
                </div>
              </div>

              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#161513] px-4 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#2c2a26]"
              >
                BOOK CONSULTATION →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Side-by-side Floating Action Buttons */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          aria-label="Back to top"
          tabIndex={visible ? 0 : -1}
          onClick={() => {
            const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
          }}
          className={cn(
            "inline-flex size-11 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-900 shadow-md transition-all duration-300 hover:border-stone-900 hover:bg-stone-900 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
            visible ? "scale-100 opacity-100" : "pointer-events-none scale-90 opacity-0",
          )}
        >
          <ArrowUp className="size-4" strokeWidth={1.75} />
        </button>

        <button
          type="button"
          aria-label={open ? "Close quick menu" : "Open quick menu"}
          onClick={() =>
            setOpen((o) => {
              if (o) setActiveTab(null);
              return !o;
            })
          }
          className={cn(
            "inline-flex size-12 items-center justify-center rounded-full shadow-lg transition-all duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
            open ? "bg-[#C2A882] text-stone-900" : "bg-[#161513] text-white hover:bg-[#8B6B43]",
          )}
        >
          {open ? <X className="size-5" /> : <MessageSquare className="size-5" strokeWidth={1.6} />}
        </button>
      </div>
    </div>
  );
}
