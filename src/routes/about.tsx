import { createFileRoute, Link } from "@tanstack/react-router";
import { Award } from "lucide-react";
import { useState } from "react";

import { FadeUp, RevealHeading, RevealImage } from "@/components/site/motion";
import { container } from "@/components/site/Sections";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getPublicCatalog } from "@/lib/admin.functions";
import type { Achievement } from "@/lib/admin-store.server";

export const Route = createFileRoute("/about")({
  loader: () => getPublicCatalog(),
  head: () => ({
    meta: [
      { title: "About Us — UKS Interiors" },
      {
        name: "description",
        content:
          "Superior service, personalized attention. Learn about UKS Interiors, our sustainable manufacturing partners and our Ruislip design studio.",
      },
      { property: "og:title", content: "About Us — UKS Interiors" },
      {
        property: "og:description",
        content:
          "Superior service, personalized attention — bespoke kitchens and home interiors from UKS Interiors.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { achievements } = Route.useLoaderData();
  const [selected, setSelected] = useState<Achievement | null>(null);
  const [galleryIdx, setGalleryIdx] = useState(0);

  const modalPhotos = selected
    ? Array.from(new Set([selected.coverImage, ...selected.gallery].filter(Boolean)))
    : [];

  return (
    <>
      <section className="pt-28 pb-12 lg:pt-36">
        <div className={container}>
          <div className="overflow-hidden rounded-xl border border-border shadow-md">
            <RevealImage
              photo={{
                src: "/images/about-hero.jpg",
                alt: "UKS Interiors Design Studio",
                width: 1920,
                height: 1080,
              }}
              className="aspect-[16/9] max-h-[68vh] w-full"
            />
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className={`${container} grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20`}>
          <div>
            <FadeUp>
              <p className="eyebrow text-muted-foreground">ABOUT US</p>
            </FadeUp>
            <RevealHeading
              as="h1"
              parts={[
                { text: "Superior service," },
                { text: "personalized attention.", accent: true },
              ]}
              className="mt-4 text-4xl leading-tight md:text-6xl"
            />
          </div>
          <FadeUp delay={0.15}>
            <p className="text-base leading-8 text-foreground/85">
              We started with the simple idea of bringing the best from us to you. From our founder
              to our front-line workers, we put lots of love and careful thought into all we do. We
              hope you enjoy all we have to offer, and share the experience with others.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="border-t border-border bg-cream py-20 lg:py-28">
        <div className={container}>
          <div className="mx-auto max-w-2xl text-center">
            <FadeUp>
              <p className="eyebrow inline-flex items-center gap-2 text-muted-foreground">
                <Award className="size-4 text-gold" />
                OUR ACHIEVEMENTS &amp; MILESTONES
              </p>
            </FadeUp>
            <RevealHeading
              parts={[
                { text: "Distinction in Design," },
                { text: "Proven Excellence.", accent: true },
              ]}
              className="mt-4 text-4xl leading-tight md:text-5xl"
            />
            <FadeUp delay={0.15}>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                A testament to our enduring pursuit of perfection, timeless British architecture,
                and elite European craftsmanship partnerships. Click any achievement to open the
                full details and project gallery.
              </p>
            </FadeUp>
          </div>

          <ul className="mt-12 grid gap-7 md:grid-cols-3">
            {achievements.map((item, i) => (
              <li key={item.id}>
                <FadeUp delay={i * 0.1} className="h-full">
                  <button
                    type="button"
                    onClick={() => {
                      setSelected(item);
                      setGalleryIdx(0);
                    }}
                    className="group flex h-full w-full flex-col justify-between overflow-hidden border border-border bg-card text-left transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg"
                  >
                    <div>
                      <div className="relative overflow-hidden">
                        <RevealImage
                          photo={{
                            src: item.coverImage,
                            alt: item.title,
                            width: 1024,
                            height: 640,
                          }}
                          delay={i * 0.1}
                          zoomOnHover
                          className="aspect-[16/10]"
                        />
                        <span className="eyebrow absolute top-3 left-3 inline-flex items-center gap-1.5 bg-charcoal/85 px-2.5 py-1 text-[0.55rem] text-white">
                          <Award className="size-3 text-gold" />
                          ACHIEVEMENT
                        </span>
                      </div>
                      <div className="p-6">
                        <h3 className="font-serif text-2xl leading-snug text-foreground">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                          {item.shortSummary}
                        </p>
                      </div>
                    </div>
                    <div className="border-t border-border px-6 py-4">
                      <span className="eyebrow inline-flex items-center gap-2 text-[0.62rem] text-gold-dark">
                        Explore Full Details &amp; Gallery{" "}
                        <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                          →
                        </span>
                      </span>
                    </div>
                  </button>
                </FadeUp>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border py-16 lg:py-20">
        <div className={`${container} grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20`}>
          <FadeUp>
            <h2 className="font-serif text-3xl font-light md:text-4xl">
              The Future is <em className="text-gold">Sustainable.</em>
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="text-[0.95rem] leading-7 text-foreground/85">
              We prioritize eco-friendly German &amp; Italian manufacturing lines, certified FSC
              timber, and energy-saving kitchen technology that endure for generations without
              compromise.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="border-t border-border py-16 lg:py-20">
        <div className={`${container} grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20`}>
          <FadeUp>
            <p className="eyebrow text-muted-foreground">QUALITY CRAFTSMANSHIP</p>
            <h2 className="mt-3 font-serif text-3xl font-light md:text-4xl">
              Distinctive and <em className="text-gold">Bold.</em>
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="text-[0.95rem] leading-7 text-foreground/85">
              From precision milled lacquered finishes to architectural stone accents, our
              installations embody the pinnacle of contemporary European design and tailored luxury
              living.
            </p>
          </FadeUp>
        </div>
      </section>

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto bg-white p-0">
          {selected && (
            <>
              <img
                src={modalPhotos[galleryIdx] ?? selected.coverImage}
                alt={selected.title}
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="space-y-5 p-7">
                {modalPhotos.length > 1 && (
                  <div className="flex flex-wrap gap-2">
                    {modalPhotos.map((src, idx) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setGalleryIdx(idx)}
                        className={`h-14 w-20 overflow-hidden rounded border-2 transition-all ${
                          galleryIdx === idx
                            ? "border-gold-dark ring-1 ring-gold-dark"
                            : "border-border opacity-75 hover:opacity-100"
                        }`}
                      >
                        <img src={src} alt="" className="size-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
                <DialogHeader>
                  <p className="eyebrow text-[0.6rem] text-gold-dark">Achievement</p>
                  <DialogTitle className="font-serif text-3xl text-foreground">
                    {selected.title}
                  </DialogTitle>
                  <DialogDescription className="whitespace-pre-line text-sm leading-7 text-foreground/85">
                    {selected.fullStory}
                  </DialogDescription>
                </DialogHeader>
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
