import { motion, useScroll, useSpring } from "motion/react";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

import logo from "@/assets/uks-logo.png.asset.json";
import { cn } from "@/lib/utils";

/** Cream curtain with the logo that lifts away once, on the first page load. */
export function IntroCurtain() {
  useEffect(() => {
    const id = window.setTimeout(() => document.documentElement.classList.add("intro-done"), 2400);
    return () => window.clearTimeout(id);
  }, []);
  return (
    <div className="uks-loader" aria-hidden="true">
      <img src={logo.url} alt="" width={631} height={250} className="logo-dark h-14 w-auto" />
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

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
      className={cn(
        "fixed right-6 bottom-6 z-40 inline-flex size-12 items-center justify-center border border-foreground bg-background text-foreground transition-all duration-500 ease-luxe hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <ArrowUp className="size-4" strokeWidth={1.5} />
    </button>
  );
}
