import { motion, useInView, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

import type { Photo } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, amount: "some" } as const;

/** Fades content up into place the first time it scrolls into view. */
export function FadeUp({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

export type HeadingPart = { text: string; accent?: boolean };

/** Heading whose words rise out of a mask one after another. */
export function RevealHeading({
  parts,
  as: Tag = "h2",
  className,
}: {
  parts: HeadingPart[];
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true });
  const words = parts.flatMap((part) =>
    part.text
      .split(" ")
      .filter(Boolean)
      .map((word) => ({ word, accent: part.accent === true })),
  );
  return (
    <Tag ref={ref} className={className}>
      {words.map(({ word, accent }, index) => (
        <span
          key={`${word}-${index}`}
          className="-mb-[0.16em] inline-block overflow-hidden pb-[0.16em] align-top"
        >
          <motion.span
            className={cn("inline-block", accent && "text-gold italic")}
            initial={{ y: "115%" }}
            animate={inView ? { y: 0 } : { y: "115%" }}
            transition={{ duration: 0.9, ease: EASE, delay: index * 0.06 }}
          >
            {word}
            {index < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Photo that is unveiled by a rising mask while it settles from a slight zoom. */
export function RevealImage({
  photo,
  className,
  delay = 0,
  parallax = false,
  zoomOnHover = false,
  from = "bottom",
}: {
  photo: Photo;
  className?: string;
  delay?: number;
  parallax?: boolean;
  zoomOnHover?: boolean;
  from?: "bottom" | "left";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  const hidden = from === "bottom" ? "inset(100% 0% 0% 0%)" : "inset(0% 100% 0% 0%)";

  return (
    <div ref={ref} className={cn("relative overflow-hidden bg-muted", className)}>
      <motion.div
        className="size-full"
        initial={{ clipPath: hidden }}
        animate={inView ? { clipPath: "inset(0% 0% 0% 0%)" } : { clipPath: hidden }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay }}
      >
        <motion.div
          className="size-full"
          initial={{ scale: 1.15 }}
          animate={inView ? { scale: 1 } : { scale: 1.15 }}
          transition={{ duration: 1.6, ease: EASE, delay }}
        >
          <div
            className={cn(
              "size-full",
              zoomOnHover &&
                "transition-transform duration-[1400ms] ease-luxe group-hover:scale-[1.07] group-focus-visible:scale-[1.07]",
            )}
          >
            <motion.img
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              loading="lazy"
              className={cn("size-full object-cover", parallax && "scale-[1.16]")}
              style={parallax ? { y } : {}}
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
