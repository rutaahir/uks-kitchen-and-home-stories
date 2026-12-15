import { createFileRoute, Link } from "@tanstack/react-router";

import { FadeUp, RevealHeading, RevealImage } from "@/components/site/motion";
import { container, CtaBand, PageHero } from "@/components/site/Sections";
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
      <PageHero
        photo={images.pageHero}
        eyebrow="Our Kitchens"
        title={[{ text: "Kitchens of" }, { text: "lasting distinction.", accent: true }]}
      >
        <p>
          Every UKS kitchen begins with a conversation. We take time to understand how you live, how
          you cook, and what your home means to you — then we design around that.
        </p>
        <Link to="/contact" className="btn-uks btn-uks-light">
          Book a Design Consultation <span className="arrow">→</span>
        </Link>
      </PageHero>

      <section className="py-24 lg:py-32">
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

      <CtaBand
        title={[{ text: "Ready to begin your" }, { text: "kitchen journey?", accent: true }]}
        text="Schedule a complimentary design consultation at our London studio or at your home."
      />
    </>
  );
}
