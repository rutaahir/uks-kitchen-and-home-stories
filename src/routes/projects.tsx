import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

import { FadeUp, RevealImage } from "@/components/site/motion";
import { container } from "@/components/site/Sections";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { liveProjects, projectHeroSlides, type LiveProject } from "@/lib/projects-data";
import { cn } from "@/lib/utils";

const STYLES = ["All", ...Array.from(new Set(liveProjects.map((p) => p.style)))];

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Completed Projects — UKS Interiors" },
      {
        name: "description",
        content:
          "Explore bespoke kitchen and home interior projects across Ruislip, Gerrards Cross, Moor Park, Windsor, Beaconsfield and London.",
      },
      { property: "og:title", content: "Completed Projects — UKS Interiors" },
      {
        property: "og:description",
        content:
          "Crafted luxury spaces and architectural interiors by UKS Interiors across London and the Home Counties.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const [slide, setSlide] = useState(0);
  const [activeStyle, setActiveStyle] = useState("All");
  const [selected, setSelected] = useState<LiveProject | null>(null);
  const [galleryIdx, setGalleryIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setSlide((s) => (s + 1) % projectHeroSlides.length), 6000);
    return () => window.clearInterval(id);
  }, []);

  const currentHero = projectHeroSlides[slide] ?? projectHeroSlides[0]!;
  const visibleProjects =
    activeStyle === "All" ? liveProjects : liveProjects.filter((p) => p.style === activeStyle);

  const modalPhotos = selected
    ? Array.from(new Set([selected.img, ...(selected.gallery ?? [])]))
    : [];

  return (
    <>
      <section className="border-b border-border bg-[#FAF8F5] pt-28 pb-16 lg:pt-36 lg:pb-20">
        <div className={container}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentHero.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14"
            >
              <div
                className={cn(
                  "relative overflow-hidden rounded-xl border border-border bg-charcoal shadow-lg",
                  currentHero.layout === "image-right" && "lg:order-2",
                )}
              >
                <img
                  src={currentHero.src}
                  alt={currentHero.title}
                  className="aspect-[16/10] w-full object-cover"
                />
                <span className="eyebrow absolute top-4 left-4 bg-charcoal/85 px-3 py-1 text-[0.6rem] text-white">
                  {currentHero.badge}
                </span>
              </div>

              <div className={cn(currentHero.layout === "image-right" && "lg:order-1")}>
                <p className="eyebrow text-gold-dark">{currentHero.tag}</p>
                <h1 className="mt-4 font-serif text-4xl leading-tight text-foreground md:text-5xl">
                  {currentHero.title}
                </h1>
                <p className="mt-5 text-[0.95rem] leading-7 text-muted-foreground">
                  {currentHero.desc}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/contact" className="btn-uks">
                    Request a Quote <span className="arrow">→</span>
                  </Link>
                  <a
                    href="#projects-grid"
                    className="inline-flex items-center gap-2 border border-border bg-white px-6 py-3 text-xs font-medium tracking-[0.14em] text-foreground uppercase transition-colors hover:bg-muted"
                  >
                    View Projects ↓
                  </a>
                </div>

                <div className="mt-8 flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    {projectHeroSlides.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        aria-label={`Slide ${idx + 1}`}
                        onClick={() => setSlide(idx)}
                        className={cn(
                          "h-1.5 rounded-full transition-all",
                          slide === idx ? "w-7 bg-gold-dark" : "w-2.5 bg-border hover:bg-gold/60",
                        )}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-muted-foreground">
                    0{slide + 1} / 0{projectHeroSlides.length}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section id="projects-grid" className="py-16 lg:py-24">
        <div className={container}>
          <div className="flex flex-wrap items-center gap-2">
            {STYLES.map((style) => (
              <button
                key={style}
                type="button"
                onClick={() => setActiveStyle(style)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-xs font-medium transition-colors",
                  activeStyle === style
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-white text-foreground/75 hover:border-foreground hover:text-foreground",
                )}
              >
                {style}
              </button>
            ))}
          </div>

          <ul className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((item, i) => (
              <li key={item.id}>
                <FadeUp delay={(i % 3) * 0.08} className="h-full">
                  <button
                    type="button"
                    onClick={() => {
                      setSelected(item);
                      setGalleryIdx(0);
                    }}
                    className="group flex h-full w-full flex-col justify-between border border-border bg-card text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div>
                      <RevealImage
                        photo={{ src: item.img, alt: item.name, width: 1200, height: 800 }}
                        delay={(i % 3) * 0.08}
                        zoomOnHover
                        className="aspect-[16/10]"
                      />
                      <div className="p-6">
                        <p className="eyebrow text-[0.6rem] text-gold-dark">{item.style}</p>
                        <h2 className="mt-2 font-serif text-2xl text-foreground">{item.name}</h2>
                        <p className="mt-2.5 line-clamp-3 text-sm leading-6 text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <div className="border-t border-border px-6 py-4">
                      <span className="eyebrow inline-flex items-center gap-2 text-[0.62rem] text-foreground">
                        EXPLORE MORE{" "}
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

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto bg-white p-0">
          {selected && (
            <>
              <img
                src={modalPhotos[galleryIdx] ?? selected.img}
                alt={selected.name}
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
                        className={cn(
                          "h-14 w-20 overflow-hidden rounded border-2 transition-all",
                          galleryIdx === idx
                            ? "border-gold-dark ring-1 ring-gold-dark"
                            : "border-border opacity-75 hover:opacity-100",
                        )}
                      >
                        <img src={src} alt="" className="size-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
                <DialogHeader>
                  <p className="eyebrow text-[0.6rem] text-gold-dark">{selected.style}</p>
                  <DialogTitle className="font-serif text-3xl text-foreground">
                    {selected.name}
                  </DialogTitle>
                  <DialogDescription className="text-sm leading-6 text-foreground/80">
                    {selected.description}
                  </DialogDescription>
                </DialogHeader>
                <div className="flex justify-end border-t border-border pt-4">
                  <Link to="/contact" className="btn-uks">
                    Request Similar Design <span className="arrow">→</span>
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
