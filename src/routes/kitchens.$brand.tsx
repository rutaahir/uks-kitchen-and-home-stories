import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import { FadeUp, RevealHeading, RevealImage } from "@/components/site/motion";
import { container, PageHero } from "@/components/site/Sections";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  novacucinaConcepts,
  novacucinaHero,
  traditionalHero,
  traditionalKitchens,
  type TraditionalKitchen,
} from "@/lib/brands-data";
import { kellerHero, kellerStyles, type KellerStyle } from "@/lib/keller-data";
import { kitchenBrands, leichtConcepts, leichtHero } from "@/lib/site-data";

export const Route = createFileRoute("/kitchens/$brand")({
  loader: ({ params }) => {
    const brand = kitchenBrands.find((item) => item.slug === params.brand);
    if (!brand) throw notFound();
    return { brand };
  },
  head: ({ loaderData }) => {
    const brand = loaderData?.brand;
    if (!brand) {
      return {
        meta: [{ title: "Kitchens — UKS Interiors" }, { name: "robots", content: "noindex" }],
      };
    }
    return {
      meta: [
        { title: `${brand.name} — UKS Interiors` },
        { name: "description", content: brand.summary },
        { property: "og:title", content: `${brand.name} — UKS Interiors` },
        { property: "og:description", content: brand.summary },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: BrandPage,
  notFoundComponent: BrandNotFound,
  errorComponent: BrandError,
});

function BrandNotFound() {
  return (
    <section className={`${container} py-48 text-center`}>
      <h1 className="text-5xl">Collection not found</h1>
      <Link to="/kitchens" className="btn-uks mt-10">
        All Kitchens <span className="arrow">→</span>
      </Link>
    </section>
  );
}

function BrandError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <section className={`${container} py-48 text-center`}>
      <h1 className="text-5xl">This page didn't load</h1>
      <Link to="/kitchens" className="btn-uks mt-10">
        All Kitchens <span className="arrow">→</span>
      </Link>
    </section>
  );
}

function LeichtBrandPage() {
  const others = kitchenBrands.filter((item) => item.slug !== "leicht");

  return (
    <>
      <section className="relative h-svh min-h-[600px] overflow-hidden bg-charcoal">
        <img
          src={leichtHero.src}
          alt={leichtHero.alt}
          width={leichtHero.width}
          height={leichtHero.height}
          className="size-full object-cover"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/25 to-transparent" />
      </section>

      <section className="py-20 lg:py-28">
        <div className={container}>
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-xs text-muted-foreground"
          >
            <Link to="/kitchens" className="hover:text-foreground">
              Kitchens
            </Link>
            <span>/</span>
            <span className="text-foreground">Leicht</span>
          </nav>

          <FadeUp>
            <p className="eyebrow text-muted-foreground">GERMAN PRECISION</p>
          </FadeUp>

          <div className="mt-5 grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-20">
            <div>
              <RevealHeading
                as="h1"
                parts={[{ text: "Architectural" }]}
                className="text-5xl leading-tight md:text-6xl"
              />
              <RevealHeading
                as="h1"
                parts={[{ text: "kitchen diversity.", accent: true }]}
                className="text-5xl leading-tight md:text-6xl"
              />
            </div>
            <FadeUp delay={0.15}>
              <p className="text-[0.95rem] leading-7 text-muted-foreground">
                LEICHT kitchens represent architectural designs that combine modern aesthetics with
                high functionality. Every kitchen concept is custom conceived and engineered in
                Germany to harmonize with your home's unique layout and structure.
              </p>
              <p className="mt-4 text-[0.95rem] leading-7 text-muted-foreground">
                Explore our selection of premium Leicht design collections, and schedule a
                consultation with our studio designers to begin building your custom kitchen.
              </p>
              <Link to="/contact" className="btn-uks mt-8 w-full justify-center">
                BOOK A DESIGN CONSULTATION <span className="arrow">→</span>
              </Link>
            </FadeUp>
          </div>
        </div>
      </section>

      <section className="pb-24 lg:pb-32">
        <div className={container}>
          <div className="grid gap-10 md:grid-cols-2 lg:gap-12">
            {leichtConcepts.map((concept, i) => (
              <FadeUp key={concept.id} delay={(i % 2) * 0.1}>
                <Link
                  to="/contact"
                  className="group block border border-border bg-card transition-shadow hover:shadow-md"
                >
                  <RevealImage
                    photo={concept.photo}
                    delay={(i % 2) * 0.1}
                    zoomOnHover
                    className="aspect-[16/10]"
                  />
                  <div className="p-7 lg:p-8">
                    <p className="eyebrow text-[0.62rem] text-gold-dark">{concept.tag}</p>
                    <h2 className="mt-3 font-serif text-2xl leading-snug text-foreground lg:text-[26px]">
                      {concept.title}
                    </h2>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{concept.desc}</p>
                    <p className="eyebrow mt-6 inline-flex items-center gap-2 text-[0.65rem] text-foreground">
                      EXPLORE THIS CONCEPT{" "}
                      <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                        →
                      </span>
                    </p>
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-cream py-24">
        <div className={container}>
          <FadeUp>
            <p className="eyebrow text-muted-foreground">More Collections</p>
          </FadeUp>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {others.map((item, i) => (
              <li key={item.slug}>
                <FadeUp delay={i * 0.12}>
                  <Link
                    to="/kitchens/$brand"
                    params={{ brand: item.slug }}
                    className="group block border border-border bg-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    <RevealImage
                      photo={item.photo}
                      delay={i * 0.12}
                      zoomOnHover
                      className="aspect-[3/2]"
                    />
                    <div className="p-6">
                      <p className="eyebrow text-[0.6rem] text-gold-dark">{item.eyebrow}</p>
                      <h3 className="mt-3 text-2xl">{item.name}</h3>
                    </div>
                  </Link>
                </FadeUp>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

function KellerStyleSplit({ style, reverse }: { style: KellerStyle; reverse: boolean }) {
  const [selected, setSelected] = useState(0);
  const [windowStart, setWindowStart] = useState(0);
  const models = style.models;
  const visibleThumbs = models.slice(windowStart, windowStart + 3);
  const current = models[selected] ?? models[0]!;

  function handleNext() {
    setSelected((prev) => {
      const next = (prev + 1) % models.length;
      if (next === 0) setWindowStart(0);
      else if (next >= windowStart + 3) setWindowStart(next - 2);
      return next;
    });
  }

  function handlePrev() {
    setSelected((prev) => {
      const next = (prev - 1 + models.length) % models.length;
      if (next === models.length - 1) setWindowStart(Math.max(0, models.length - 3));
      else if (next < windowStart) setWindowStart(next);
      return next;
    });
  }

  function scrollToNext(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: "smooth" });
  }

  return (
    <section id={style.id} className="border-t border-border bg-background py-14 lg:py-20">
      <div className={`${container} grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14`}>
        <div className={`space-y-8 lg:col-span-5 ${reverse ? "lg:order-2" : ""}`}>
          <div>
            <h2 className="font-serif text-4xl text-foreground md:text-5xl">{style.title}</h2>
            <p className="mt-4 text-[0.95rem] leading-7 text-muted-foreground">{style.desc}</p>
            <Link to="/contact" className="btn-uks mt-6">
              Read more <span className="arrow">→</span>
            </Link>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              {visibleThumbs.map((m, idx) => {
                const absIndex = windowStart + idx;
                const isActive = absIndex === selected;
                return (
                  <button
                    key={m.name}
                    type="button"
                    onClick={() => setSelected(absIndex)}
                    className={`group overflow-hidden border text-left transition-all ${
                      isActive
                        ? "border-gold ring-2 ring-gold/40"
                        : "border-border opacity-80 hover:opacity-100"
                    }`}
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-muted">
                      <img
                        src={m.image}
                        alt={m.name}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <p className="truncate px-2 py-1.5 text-[11px] font-medium text-foreground">
                      {m.name}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous kitchen model"
                  onClick={handlePrev}
                  className="inline-flex size-9 items-center justify-center border border-border bg-white text-foreground transition-colors hover:bg-muted"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next kitchen model"
                  onClick={handleNext}
                  className="inline-flex size-9 items-center justify-center border border-border bg-white text-foreground transition-colors hover:bg-muted"
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>

              {style.nextId && style.nextTitle && (
                <button
                  type="button"
                  onClick={() => scrollToNext(style.nextId!)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span>{style.nextTitle}</span>
                  <ArrowDown className="size-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className={`lg:col-span-7 ${reverse ? "lg:order-1" : ""}`}>
          <div className="group relative overflow-hidden border border-border bg-muted">
            <img
              key={current.image}
              src={current.image}
              alt={current.name}
              className="aspect-[16/10] w-full object-cover transition-opacity duration-300"
            />
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border bg-card px-6 py-4">
              <p className="font-serif text-xl text-foreground">{current.name}</p>
              <Link
                to="/contact"
                className="eyebrow inline-flex items-center gap-2 text-[0.65rem] text-foreground hover:text-gold-dark"
              >
                More about this kitchen <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function KellerBrandPage() {
  const others = kitchenBrands.filter((item) => item.slug !== "keller");

  return (
    <>
      <section className="relative h-svh min-h-[600px] overflow-hidden bg-charcoal">
        <img
          src={kellerHero.src}
          alt={kellerHero.alt}
          className="size-full object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/25 to-transparent" />
      </section>

      <section className="py-14 lg:py-20">
        <div className={container}>
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-xs text-muted-foreground"
          >
            <Link to="/kitchens" className="hover:text-foreground">
              Kitchens
            </Link>
            <span>/</span>
            <span className="text-foreground">Keller</span>
          </nav>

          <FadeUp>
            <p className="eyebrow text-muted-foreground">DUTCH PRECISION</p>
          </FadeUp>

          <div className="mt-5 grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-20">
            <div>
              <RevealHeading
                as="h1"
                parts={[{ text: "Kitchens in" }]}
                className="text-5xl leading-tight md:text-6xl"
              />
              <RevealHeading
                as="h1"
                parts={[{ text: "4 interior styles.", accent: true }]}
                className="text-5xl leading-tight md:text-6xl"
              />
            </div>
            <FadeUp delay={0.15}>
              <p className="text-[0.95rem] leading-7 text-muted-foreground">
                Keller kitchens are designed and crafted in the Netherlands, combining sleek,
                minimalist Dutch aesthetics with exceptional sustainability and custom
                craftsmanship.
              </p>
              <p className="mt-4 text-[0.95rem] leading-7 text-muted-foreground">
                Explore their collections organized into four signature interior styles: Modern,
                Classic, Country, and Industrial. Click on any model thumbnail to view the details.
              </p>
            </FadeUp>
          </div>
        </div>
      </section>

      <div>
        {kellerStyles.map((style, i) => (
          <KellerStyleSplit key={style.id} style={style} reverse={i % 2 === 1} />
        ))}
      </div>

      <section className="border-t border-border bg-cream py-24">
        <div className={container}>
          <FadeUp>
            <p className="eyebrow text-muted-foreground">More Collections</p>
          </FadeUp>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {others.map((item, i) => (
              <li key={item.slug}>
                <FadeUp delay={i * 0.12}>
                  <Link
                    to="/kitchens/$brand"
                    params={{ brand: item.slug }}
                    className="group block border border-border bg-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    <RevealImage
                      photo={item.photo}
                      delay={i * 0.12}
                      zoomOnHover
                      className="aspect-[3/2]"
                    />
                    <div className="p-6">
                      <p className="eyebrow text-[0.6rem] text-gold-dark">{item.eyebrow}</p>
                      <h3 className="mt-3 text-2xl">{item.name}</h3>
                    </div>
                  </Link>
                </FadeUp>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

function NovacucinaBrandPage() {
  const others = kitchenBrands.filter((item) => item.slug !== "novacucina");

  return (
    <>
      <section className="relative h-svh min-h-[600px] overflow-hidden bg-charcoal">
        <img
          src={novacucinaHero.src}
          alt={novacucinaHero.alt}
          className="size-full object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/25 to-transparent" />
      </section>

      <section className="py-20 lg:py-28">
        <div className={container}>
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-xs text-muted-foreground"
          >
            <Link to="/kitchens" className="hover:text-foreground">
              Kitchens
            </Link>
            <span>/</span>
            <span className="text-foreground">Novacucina</span>
          </nav>

          <FadeUp>
            <p className="eyebrow text-muted-foreground">ITALIAN ELEGANCE</p>
          </FadeUp>

          <div className="mt-5 grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-20">
            <div>
              <RevealHeading
                as="h1"
                parts={[{ text: "Bespoke Italian" }]}
                className="text-5xl leading-tight md:text-6xl"
              />
              <RevealHeading
                as="h1"
                parts={[{ text: "kitchen structures.", accent: true }]}
                className="text-5xl leading-tight md:text-6xl"
              />
            </div>
            <FadeUp delay={0.15}>
              <p className="text-[0.95rem] leading-7 text-muted-foreground">
                Take a seat. From here you can start getting to know our collections. It is the
                beginning of the journey we will take together. A journey in which we will show you
                what we have designed for you. For your home. For your better living spaces.
              </p>
              <p className="mt-4 text-[0.95rem] leading-7 text-muted-foreground">
                Because that is our role: to propose the best solutions to your needs. Explore our
                selection of premium Novacucina design collections, and schedule a consultation with
                our studio designers to begin building your custom kitchen.
              </p>
              <Link to="/contact" className="btn-uks mt-8 w-full justify-center">
                BOOK A DESIGN CONSULTATION <span className="arrow">→</span>
              </Link>
            </FadeUp>
          </div>
        </div>
      </section>

      <section className="pb-24 lg:pb-32">
        <div className={container}>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {novacucinaConcepts.map((concept, i) => (
              <FadeUp key={concept.id} delay={(i % 3) * 0.1}>
                <Link
                  to="/contact"
                  className="group flex h-full flex-col overflow-hidden border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <RevealImage
                    photo={{ src: concept.img, alt: concept.title, width: 1200, height: 800 }}
                    delay={(i % 3) * 0.1}
                    zoomOnHover
                    className="aspect-[16/10]"
                  />
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="eyebrow text-[0.6rem] text-gold-dark">{concept.tag}</p>
                      <h2 className="mt-2 font-serif text-2xl text-foreground">{concept.title}</h2>
                      <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                        {concept.desc}
                      </p>
                    </div>
                    <p className="eyebrow mt-6 inline-flex items-center gap-2 text-[0.62rem] text-foreground">
                      ENQUIRE ABOUT THIS CONCEPT{" "}
                      <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                        →
                      </span>
                    </p>
                  </div>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-cream py-24">
        <div className={container}>
          <FadeUp>
            <p className="eyebrow text-muted-foreground">More Collections</p>
          </FadeUp>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {others.map((item, i) => (
              <li key={item.slug}>
                <FadeUp delay={i * 0.12}>
                  <Link
                    to="/kitchens/$brand"
                    params={{ brand: item.slug }}
                    className="group block border border-border bg-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    <RevealImage
                      photo={item.photo}
                      delay={i * 0.12}
                      zoomOnHover
                      className="aspect-[3/2]"
                    />
                    <div className="p-6">
                      <p className="eyebrow text-[0.6rem] text-gold-dark">{item.eyebrow}</p>
                      <h3 className="mt-3 text-2xl">{item.name}</h3>
                    </div>
                  </Link>
                </FadeUp>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

function TraditionalBrandPage() {
  const others = kitchenBrands.filter((item) => item.slug !== "bespoke-traditional");
  const [selected, setSelected] = useState<TraditionalKitchen | null>(null);

  return (
    <>
      <section className="relative h-svh min-h-[600px] overflow-hidden bg-charcoal">
        <img
          src={traditionalHero.src}
          alt={traditionalHero.alt}
          className="size-full object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/25 to-transparent" />
      </section>

      <section className="py-20 lg:py-28">
        <div className={container}>
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-xs text-muted-foreground"
          >
            <Link to="/" className="hover:text-foreground">
              Home
            </Link>
            <span>/</span>
            <Link to="/kitchens" className="hover:text-foreground">
              Kitchens
            </Link>
            <span>/</span>
            <span className="text-foreground">Bespoke Traditional Kitchen</span>
          </nav>

          <FadeUp>
            <p className="eyebrow text-muted-foreground">BRITISH CRAFTSMANSHIP</p>
          </FadeUp>

          <div className="mt-5 grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-20">
            <div>
              <RevealHeading
                as="h1"
                parts={[{ text: "Bespoke Traditional" }]}
                className="text-5xl leading-tight md:text-6xl"
              />
              <RevealHeading
                as="h1"
                parts={[{ text: "kitchen elegance.", accent: true }]}
                className="text-5xl leading-tight md:text-6xl"
              />
            </div>
            <FadeUp delay={0.15}>
              <p className="text-[0.95rem] leading-7 text-muted-foreground">
                Our Bespoke Traditional Kitchen collection celebrates the enduring beauty of
                timeless British joinery, in-frame cabinetry, and artisanal painted finishes. Every
                composition is made to measure, blending classic proportions with modern functional
                elegance.
              </p>
              <p className="mt-4 text-[0.95rem] leading-7 text-muted-foreground">
                Browse our curated traditional kitchen styles below. Click any kitchen to explore
                high-resolution details, handcrafted cabinetry specifications, and all available
                hand-painted colour swatches.
              </p>
              <Link to="/contact" className="btn-uks mt-8 w-full justify-center">
                BOOK A DESIGN CONSULTATION <span className="arrow">→</span>
              </Link>
            </FadeUp>
          </div>
        </div>
      </section>

      <section className="pb-24 lg:pb-32">
        <div className={container}>
          <div className="grid gap-10 md:grid-cols-2 lg:gap-12">
            {traditionalKitchens.map((item, i) => (
              <FadeUp key={item.id} delay={(i % 2) * 0.12}>
                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  className="group block w-full border border-border bg-card text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <RevealImage
                    photo={{ src: item.image, alt: item.name, width: 1600, height: 1066 }}
                    delay={(i % 2) * 0.12}
                    zoomOnHover
                    className="aspect-[16/10]"
                  />
                  <div className="p-7 lg:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="eyebrow text-[0.6rem] text-gold-dark">In-Frame Design</span>
                      <span className="rounded bg-cream px-2.5 py-0.5 text-[11px] font-medium text-foreground/80">
                        {item.colors.length} Finishes
                      </span>
                    </div>
                    <h2 className="mt-3 font-serif text-2xl text-foreground lg:text-3xl">
                      {item.name}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.subtitle}</p>
                    <p className="eyebrow mt-6 inline-flex items-center gap-2 text-[0.65rem] text-foreground">
                      VIEW SPECIFICATIONS &amp; COLOURS{" "}
                      <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                        →
                      </span>
                    </p>
                  </div>
                </button>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-cream py-24">
        <div className={container}>
          <FadeUp>
            <p className="eyebrow text-muted-foreground">More Collections</p>
          </FadeUp>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {others.map((item, i) => (
              <li key={item.slug}>
                <FadeUp delay={i * 0.12}>
                  <Link
                    to="/kitchens/$brand"
                    params={{ brand: item.slug }}
                    className="group block border border-border bg-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    <RevealImage
                      photo={item.photo}
                      delay={i * 0.12}
                      zoomOnHover
                      className="aspect-[3/2]"
                    />
                    <div className="p-6">
                      <p className="eyebrow text-[0.6rem] text-gold-dark">{item.eyebrow}</p>
                      <h3 className="mt-3 text-2xl">{item.name}</h3>
                    </div>
                  </Link>
                </FadeUp>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto bg-white p-0">
          {selected && (
            <>
              <img
                src={selected.image}
                alt={selected.name}
                className="aspect-[16/9] w-full object-cover"
              />
              <div className="space-y-6 p-7">
                <DialogHeader>
                  <p className="eyebrow text-[0.6rem] text-gold-dark">
                    {selected.atAGlance.style} · {selected.atAGlance.design}
                  </p>
                  <DialogTitle className="font-serif text-3xl text-foreground">
                    {selected.name}
                  </DialogTitle>
                  <DialogDescription className="text-sm leading-6 text-foreground/80">
                    {selected.description}
                  </DialogDescription>
                </DialogHeader>

                {selected.closerLook.length > 0 && (
                  <div className="space-y-3 border-t border-border pt-5">
                    <h3 className="eyebrow text-xs text-foreground">A Closer Look</h3>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {selected.closerLook.map((detail) => (
                        <div
                          key={detail.heading}
                          className="rounded border border-border bg-cream/50 p-3.5"
                        >
                          <h4 className="font-serif text-lg text-foreground">{detail.heading}</h4>
                          <p className="mt-1 text-xs leading-5 text-muted-foreground">
                            {detail.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="border-t border-border pt-5">
                  <h3 className="eyebrow text-xs text-foreground">
                    Available Hand-Painted Finishes ({selected.colors.length})
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {selected.colors.map((c) => (
                      <span
                        key={c.name}
                        className="rounded-full border border-border bg-cream/60 px-2.5 py-1 text-[11px] font-medium text-foreground"
                      >
                        {c.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end border-t border-border pt-4">
                  <Link to="/contact" className="btn-uks">
                    Book a Design Consultation <span className="arrow">→</span>
                  </Link>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

function BrandPage() {
  const { brand } = Route.useLoaderData();
  if (brand.slug === "leicht") {
    return <LeichtBrandPage />;
  }
  if (brand.slug === "keller") {
    return <KellerBrandPage />;
  }
  if (brand.slug === "novacucina") {
    return <NovacucinaBrandPage />;
  }
  if (brand.slug === "bespoke-traditional") {
    return <TraditionalBrandPage />;
  }
  const others = kitchenBrands.filter((item) => item.slug !== brand.slug);
  return (
    <>
      <PageHero
        photo={brand.photo}
        eyebrow={`${brand.eyebrow} — ${brand.origin}`}
        title={[{ text: brand.name }]}
      >
        <p>{brand.summary}</p>
        <Link to="/contact" className="btn-uks btn-uks-light">
          Book a Design Consultation <span className="arrow">→</span>
        </Link>
      </PageHero>

      <section className="py-24 lg:py-32">
        <div className={`${container} grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-24`}>
          <div>
            <FadeUp>
              <p className="eyebrow text-muted-foreground">The Collection</p>
            </FadeUp>
            <RevealHeading
              parts={[{ text: "Made in" }, { text: `${brand.origin}.`, accent: true }]}
              className="mt-5 text-5xl md:text-6xl"
            />
            <FadeUp delay={0.15}>
              <p className="mt-7 max-w-lg text-[0.95rem] leading-7 text-muted-foreground">
                {brand.detail}
              </p>
              <p className="mt-4 max-w-lg text-[0.95rem] leading-7 text-muted-foreground">
                Visit our showroom to see the finishes in person, and talk through your plans with
                our studio designers.
              </p>
            </FadeUp>
          </div>
          <RevealImage photo={brand.photo} parallax className="aspect-[4/4.4]" />
        </div>
      </section>

      <section className="border-t border-border bg-cream py-24">
        <div className={container}>
          <FadeUp>
            <p className="eyebrow text-muted-foreground">More Collections</p>
          </FadeUp>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {others.map((item, i) => (
              <li key={item.slug}>
                <FadeUp delay={i * 0.12}>
                  <Link
                    to="/kitchens/$brand"
                    params={{ brand: item.slug }}
                    className="group block border border-border bg-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    <RevealImage
                      photo={item.photo}
                      delay={i * 0.12}
                      zoomOnHover
                      className="aspect-[3/2]"
                    />
                    <div className="p-6">
                      <p className="eyebrow text-[0.6rem] text-gold-dark">{item.eyebrow}</p>
                      <h3 className="mt-3 text-2xl">{item.name}</h3>
                    </div>
                  </Link>
                </FadeUp>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
