import { Link } from "@tanstack/react-router";
import type { CSSProperties, ReactNode } from "react";

import { FadeUp, RevealHeading, type HeadingPart } from "@/components/site/motion";
import type { Photo } from "@/lib/site-data";

export const container = "mx-auto max-w-[1400px] px-6 lg:px-10";

/** Dark photo header used at the top of inner pages. */
export function PageHero({
  photo,
  eyebrow,
  title,
  children,
}: {
  photo: Photo;
  eyebrow: string;
  title: HeadingPart[];
  children?: ReactNode;
}) {
  const words = title.flatMap((part) =>
    part.text
      .split(" ")
      .filter(Boolean)
      .map((word) => ({ word, accent: part.accent === true })),
  );
  return (
    <section className="relative isolate flex min-h-[72svh] items-end overflow-hidden bg-charcoal text-on-image">
      <div className="hero-open absolute inset-0 -z-10">
        <img
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          fetchPriority="high"
          className="kenburns size-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/55" />
      </div>
      <div className={`${container} w-full pt-40 pb-16 lg:pb-24`}>
        <p className="eyebrow hero-fade text-on-image/80">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-5xl leading-[1.05] md:text-6xl lg:text-7xl">
          {words.map(({ word, accent }, index) => (
            <span
              key={`${word}-${index}`}
              className="hero-word"
              style={{ "--i": index } as CSSProperties}
            >
              <span className={accent ? "text-gold-light italic" : undefined}>
                {word}
                {index < words.length - 1 ? "\u00A0" : ""}
              </span>
            </span>
          ))}
        </h1>
        {children ? (
          <div className="hero-fade mt-7 max-w-2xl space-y-4 text-base leading-7 text-on-image/85 [--d:0.5s]">
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}

/** Closing call-to-action band shared by most pages. */
export function CtaBand({ title, text }: { title: HeadingPart[]; text: string }) {
  return (
    <section className="border-t border-border bg-cream-dark">
      <div className={`${container} py-24 lg:py-32`}>
        <div className="mx-auto max-w-2xl">
          <RevealHeading parts={title} className="text-4xl leading-tight md:text-5xl lg:text-6xl" />
          <FadeUp delay={0.2}>
            <p className="mt-6 text-base text-muted-foreground">{text}</p>
            <Link to="/contact" className="btn-uks mt-9">
              Book a Consultation <span className="arrow">→</span>
            </Link>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
