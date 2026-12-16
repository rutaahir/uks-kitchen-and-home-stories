import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

import { FadeUp } from "@/components/site/motion";
import { container } from "@/components/site/Sections";
import { wardrobeOverviewSections, type WardrobeOverviewSection } from "@/lib/wardrobes-data";

export const Route = createFileRoute("/bedrooms/wardrobes/")({
  head: () => ({
    meta: [
      { title: "Wardrobes Overview — UKS Interiors" },
      {
        name: "description",
        content:
          "Explore Novamobili hinged door wardrobes, sliding door wardrobes, flush-closing sliding doors, walk-in closets and wardrobe accessories at UKS Interiors.",
      },
      { property: "og:title", content: "Wardrobes Overview — UKS Interiors" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: WardrobesOverviewPage,
});

function WardrobeCarouselSection({ sec }: { sec: WardrobeOverviewSection }) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  function scroll(dir: "left" | "right") {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.max(320, el.clientWidth * 0.75);
    el.scrollBy({ left: dir === "left" ? -step : step, behavior: "smooth" });
  }

  return (
    <section className="border-t border-border py-16 lg:py-20">
      <div className={container}>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-serif text-2xl tracking-[0.06em] text-foreground uppercase md:text-3xl">
            {sec.title}
          </h2>
          <div className="flex items-center gap-3 text-xs tracking-[0.12em] uppercase">
            <span className="text-muted-foreground">{sec.count}</span>
            <span className="text-border">/</span>
            <Link
              to="/bedrooms/wardrobes/$category"
              params={{ category: sec.link.split("/").pop() ?? "hinged-doors" }}
              className="link-underline font-medium text-gold-dark"
            >
              Discover all →
            </Link>
          </div>
        </div>

        <div className="relative">
          <div
            ref={scrollerRef}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {sec.products.map((p) => (
              <Link
                key={p.name}
                to="/bedrooms/wardrobes/$category"
                params={{ category: sec.link.split("/").pop() ?? "hinged-doors" }}
                className="group w-[78vw] shrink-0 snap-start border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:w-[46%] lg:w-[31.8%]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-lg text-foreground">{p.name}</h3>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-4 flex justify-end gap-2">
            <button
              type="button"
              aria-label={`Scroll ${sec.title} left`}
              onClick={() => scroll("left")}
              className="inline-flex size-9 items-center justify-center border border-border bg-white text-foreground transition-colors hover:bg-muted"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              aria-label={`Scroll ${sec.title} right`}
              onClick={() => scroll("right")}
              className="inline-flex size-9 items-center justify-center border border-border bg-white text-foreground transition-colors hover:bg-muted"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function WardrobesOverviewPage() {
  return (
    <>
      <section className="relative flex h-[78vh] min-h-[540px] flex-col justify-between overflow-hidden bg-charcoal text-white">
        <img
          src="/images/wardrobes/uks-novamobili-wardrobes-amb-vico.jpg"
          alt="Novamobili Designer Wardrobes"
          className="absolute inset-0 size-full object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-black/10 to-black/45" />

        <div className={`${container} relative z-10 pt-28 lg:pt-32`}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-white/85">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <span className="text-white">Wardrobes</span>
          </nav>
        </div>

        <div className={`${container} relative z-10 pb-12 lg:pb-16`}>
          <FadeUp>
            <h1 className="font-serif text-5xl font-light tracking-[0.06em] text-white uppercase md:text-7xl">
              WARDROBES
            </h1>
          </FadeUp>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className={container}>
          <FadeUp>
            <p className="max-w-5xl text-[0.95rem] leading-8 text-foreground/85">
              Novamobili&apos;s{" "}
              <strong className="font-semibold text-foreground">
                designer wardrobes for the bedroom
              </strong>{" "}
              are a contemporary, functional solution to your furniture requirements. Quality raw
              materials, attention to details and finishes, for a comprehensive system that&apos;s
              all about flexibility and optimization. With our{" "}
              <strong className="font-semibold text-foreground">designer wardrobes</strong>, you can
              make smarter use of space in your bedroom and living area, customizing them with
              different finishes, handles and accessories. Our catalogue features a number of
              collections that cater to all manner of styles and needs, with everything from hinged
              to sliding doors, and even flush-closing sliding door options: all wardrobes are fully
              customizable.
            </p>
          </FadeUp>
        </div>
      </section>

      <div>
        {wardrobeOverviewSections.map((sec) => (
          <WardrobeCarouselSection key={sec.id} sec={sec} />
        ))}
      </div>
    </>
  );
}
