import { createFileRoute, Link } from "@tanstack/react-router";

import { FadeUp, RevealHeading, RevealImage } from "@/components/site/motion";
import { container } from "@/components/site/Sections";
import { images, kitchenBrands } from "@/lib/site-data";

export const Route = createFileRoute("/kitchens/")({
  head: () => ({
    meta: [
      { title: "Bespoke Kitchens — UKS Interiors" },
      {
        name: "description",
        content:
          "Explore UKS Interiors kitchen collections: German Leicht, Dutch Keller, Italian Novacucina and bespoke traditional British kitchens.",
      },
      { property: "og:title", content: "Bespoke Kitchens — UKS Interiors" },
      {
        property: "og:description",
        content: "Kitchens of lasting distinction, designed around how you live.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: KitchensPage,
});

function KitchensPage() {
  return (
    <>
      <section className="relative h-svh min-h-[600px] overflow-hidden bg-charcoal">
        <img
          src={images.pageHero.src}
          alt={images.pageHero.alt}
          width={images.pageHero.width}
          height={images.pageHero.height}
          className="size-full object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/25 to-transparent" />
      </section>

      <section className="py-16 lg:py-24">
        <div className={container}>
          <FadeUp>
            <p className="eyebrow text-muted-foreground">OUR KITCHENS</p>
          </FadeUp>

          <div className="mt-5 grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-20">
            <div>
              <RevealHeading
                as="h1"
                parts={[{ text: "Kitchens of" }]}
                className="text-5xl leading-tight md:text-6xl"
              />
              <RevealHeading
                as="h1"
                parts={[{ text: "lasting distinction.", accent: true }]}
                className="text-5xl leading-tight md:text-6xl"
              />
            </div>
            <FadeUp delay={0.15}>
              <p className="text-[0.95rem] leading-7 text-muted-foreground">
                Every UKS kitchen begins with a conversation. We take time to understand how you
                live, how you cook, and what your home means to you — then we design around that.
              </p>
              <p className="mt-4 text-[0.95rem] leading-7 text-muted-foreground">
                From concept through installation, our craftsmen work exclusively with premium
                European materials, delivering a result that is both beautiful and built to last.
              </p>
              <Link to="/contact" className="btn-uks mt-8 w-full justify-center">
                BOOK A DESIGN CONSULTATION <span className="arrow">→</span>
              </Link>
            </FadeUp>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-20 lg:py-28">
        <div className={container}>
          <FadeUp>
            <p className="eyebrow text-muted-foreground">Our Brand Collections</p>
          </FadeUp>
          <RevealHeading
            parts={[{ text: "Guaranteed European" }, { text: "excellence.", accent: true }]}
            className="mt-5 text-5xl md:text-6xl"
          />
          <ul className="mt-16 space-y-20 lg:space-y-28">
            {kitchenBrands.map((brand, i) => (
              <li key={brand.slug} className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20">
                <Link
                  to="/kitchens/$brand"
                  params={{ brand: brand.slug }}
                  aria-label={brand.name}
                  className={`group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${i % 2 === 1 ? "lg:order-2" : ""}`}
                >
                  <RevealImage
                    photo={brand.photo}
                    zoomOnHover
                    from={i % 2 === 1 ? "bottom" : "left"}
                    className="aspect-[3/2]"
                  />
                </Link>
                <FadeUp delay={0.15}>
                  <p className="eyebrow text-gold-dark">
                    {brand.eyebrow} — {brand.origin}
                  </p>
                  <h3 className="mt-4 text-4xl md:text-5xl">{brand.name}</h3>
                  <p className="mt-5 max-w-lg text-[0.95rem] leading-7 text-muted-foreground">
                    {brand.detail}
                  </p>
                  <Link
                    to="/kitchens/$brand"
                    params={{ brand: brand.slug }}
                    className="btn-uks mt-8"
                  >
                    Explore Collection <span className="arrow">→</span>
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
