import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";

import { FadeUp } from "@/components/site/motion";
import { container } from "@/components/site/Sections";
import { wardrobeCategories } from "@/lib/wardrobes-data";

export const Route = createFileRoute("/bedrooms/wardrobes/$category")({
  loader: ({ params }) => {
    const data = wardrobeCategories[params.category];
    if (!data) throw notFound();
    return data;
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.breadcrumb} — UKS Interiors`
          : "Wardrobes — UKS Interiors",
      },
      ...(loaderData ? [{ name: "description", content: loaderData.shortIntro }] : []),
    ],
  }),
  component: WardrobeCategoryPage,
});

function WardrobeCategoryPage() {
  const data = Route.useLoaderData();
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <header className="pt-32 pb-12 lg:pt-40 lg:pb-16">
        <div className={container}>
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-xs text-muted-foreground"
          >
            <Link to="/bedrooms" className="hover:text-foreground">
              Bedrooms
            </Link>
            <span>/</span>
            <Link to="/bedrooms/wardrobes" className="hover:text-foreground">
              Wardrobes
            </Link>
            <span>/</span>
            <span className="text-foreground">{data.breadcrumb}</span>
          </nav>

          <FadeUp>
            <h1 className="font-serif text-4xl font-light tracking-[0.04em] text-foreground uppercase md:text-6xl lg:text-7xl">
              {data.title}
            </h1>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="mt-6 max-w-4xl text-[0.95rem] leading-7 text-foreground/80">
              <p>{expanded ? data.fullIntro : data.shortIntro}</p>
              <button
                type="button"
                onClick={() => setExpanded((e) => !e)}
                className="mt-3 text-xs font-semibold tracking-[0.14em] text-gold-dark uppercase hover:underline"
              >
                {expanded ? "READ LESS" : "READ MORE"}
              </button>
            </div>
          </FadeUp>
        </div>
      </header>

      <section className="pb-24 lg:pb-32">
        <div className={container}>
          <div className="grid gap-10 md:grid-cols-2 lg:gap-12">
            {data.items.map((item, i) => (
              <FadeUp key={item.id} delay={(i % 2) * 0.1}>
                <Link
                  to="/contact"
                  className="group block overflow-hidden border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="size-full object-cover transition-all duration-500 group-hover:scale-105"
                    />
                    {item.hoverImage && (
                      <img
                        src={item.hoverImage}
                        alt={`${item.title} interior`}
                        loading="lazy"
                        className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      />
                    )}
                  </div>
                  <div className="p-7 lg:p-8">
                    <h2 className="font-serif text-2xl tracking-[0.04em] text-foreground uppercase">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.desc}</p>
                    <p className="eyebrow mt-6 inline-flex items-center gap-2 text-[0.65rem] text-foreground">
                      ENQUIRE ABOUT THIS MODEL{" "}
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
    </>
  );
}
