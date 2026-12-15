import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import { FadeUp, RevealImage } from "@/components/site/motion";
import { container, CtaBand, PageHero } from "@/components/site/Sections";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { images, projects } from "@/lib/site-data";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Our Recent Work — UKS Interiors" },
      {
        name: "description",
        content:
          "Browse recent UKS Interiors kitchen projects across Ruislip, Gerrards Cross, Windsor, Beaconsfield and beyond.",
      },
      { property: "og:title", content: "Our Recent Work — UKS Interiors" },
      {
        property: "og:description",
        content: "Crafted luxury spaces and architectural interiors by UKS Interiors.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const [open, setOpen] = useState<number | null>(null);
  const current = open === null ? undefined : projects[open];
  const step = (by: number) =>
    setOpen((i) => (i === null ? i : (i + by + projects.length) % projects.length));

  return (
    <>
      <PageHero
        photo={images.projectsHero}
        eyebrow="Our Recent Work"
        title={[
          { text: "Crafted Luxury Spaces &" },
          { text: "Architectural Interiors", accent: true },
        ]}
      >
        <p>
          We transform kitchens, bedrooms, bathrooms and bespoke media walls into beautiful,
          practical spaces that reflect the way you live. Every project shows our commitment to
          craftsmanship and fine detail.
        </p>
      </PageHero>

      <section className="py-24 lg:py-32">
        <ul className={`${container} grid gap-x-8 gap-y-16 md:grid-cols-2`}>
          {projects.map((item, i) => (
            <li key={item.title} className={i % 2 === 1 ? "md:mt-20" : ""}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`View ${item.title} photo`}
                className="group block w-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <RevealImage photo={item.photo} zoomOnHover className="aspect-[3/2]" />
                <FadeUp delay={0.1}>
                  <p className="eyebrow mt-6 text-[0.6rem] text-gold-dark">{item.style}</p>
                  <h2 className="mt-2 text-3xl">
                    <span className="link-underline">{item.title}</span>
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
                    {item.text}
                  </p>
                </FadeUp>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <Dialog open={current !== undefined} onOpenChange={(next) => !next && setOpen(null)}>
        <DialogContent className="w-[94vw] max-w-5xl gap-0 border-0 bg-charcoal p-0 text-on-image sm:rounded-none">
          {current ? (
            <>
              <img
                key={current.photo.src}
                src={current.photo.src}
                alt={current.photo.alt}
                width={current.photo.width}
                height={current.photo.height}
                className="page-in max-h-[72vh] w-full object-contain"
              />
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 p-6">
                <div className="min-w-0">
                  <DialogTitle className="font-serif text-2xl font-normal">
                    {current.title}
                  </DialogTitle>
                  <DialogDescription className="mt-1 text-sm text-on-image/70">
                    {current.text}
                  </DialogDescription>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    aria-label="Previous project"
                    onClick={() => step(-1)}
                    className="inline-flex size-11 items-center justify-center border border-on-image/50 transition-colors hover:bg-on-image hover:text-charcoal focus-visible:outline-2 focus-visible:outline-gold-light"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project"
                    onClick={() => step(1)}
                    className="inline-flex size-11 items-center justify-center border border-on-image/50 transition-colors hover:bg-on-image hover:text-charcoal focus-visible:outline-2 focus-visible:outline-gold-light"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>

      <CtaBand
        title={[{ text: "Start your own" }, { text: "UKS project.", accent: true }]}
        text="Every project begins with a conversation. Book a complimentary consultation with our design team."
      />
    </>
  );
}
