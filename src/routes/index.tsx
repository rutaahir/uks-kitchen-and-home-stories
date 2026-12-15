import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { Star } from "lucide-react";
import { useRef } from "react";

import { Hero } from "@/components/site/Hero";
import { FadeUp, RevealHeading, RevealImage } from "@/components/site/motion";
import { container, CtaBand } from "@/components/site/Sections";
import { getPublicCatalog } from "@/lib/admin.functions";
import { images, kitchenBrands, testimonials } from "@/lib/site-data";
import { cn } from "@/lib/utils";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  loader: () => getPublicCatalog(),
  head: () => ({
    meta: [
      { title: "UKS Interiors — Bespoke Kitchens & Home Interiors" },
      {
        name: "description",
        content:
          "Bespoke German, Dutch, Italian and British kitchens, fitted wardrobes and premium appliances, designed and installed by UKS Interiors in Ruislip.",
      },
      { property: "og:title", content: "UKS Interiors — Bespoke Kitchens & Home Interiors" },
      {
        property: "og:description",
        content:
          "Bespoke kitchen design combining elegance, functionality and uncompromising craftsmanship.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const CARD_OFFSETS = ["lg:mt-0", "lg:mt-10", "lg:mt-4", "lg:mt-14"];

/** Oversized line of type that drifts sideways as the page scrolls past it. */
function ScrollBand() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["8%", "-38%"]);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="overflow-hidden border-y border-border bg-background py-10 lg:py-14"
    >
      <motion.p
        style={{ x }}
        className="font-serif text-6xl whitespace-nowrap text-foreground/15 md:text-8xl lg:text-9xl"
      >
        German precision <span className="text-gold italic">·</span> Dutch warmth{" "}
        <span className="text-gold italic">·</span> Italian elegance{" "}
        <span className="text-gold italic">·</span> British craftsmanship
      </motion.p>
    </div>
  );
}

function Index() {
  const { products, offers, achievements } = Route.useLoaderData();
  const homeOffers = offers.slice(0, 2);
  const homeProducts = products.slice(0, 3);
  const homeAchievements = achievements.slice(0, 3);

  return (
    <>
      <Hero />

      {/* Kitchen collections */}
      <section className="bg-background py-24 lg:py-36">
        <div className={container}>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-end lg:gap-20">
            <div>
              <FadeUp>
                <p className="eyebrow text-muted-foreground">Our Collections</p>
              </FadeUp>
              <RevealHeading
                parts={[{ text: "Luxury" }, { text: "kitchens.", accent: true }]}
                className="mt-5 text-5xl md:text-6xl"
              />
            </div>
            <FadeUp delay={0.15}>
              <p className="text-[0.95rem] leading-7 text-muted-foreground">
                Our{" "}
                <strong className="font-medium text-foreground">European Kitchen collection</strong>{" "}
                brings together modern design, advanced technology and{" "}
                <strong className="font-medium text-foreground">timeless craftsmanship</strong>.
                German kitchens are known for precision engineering, Dutch kitchens for sustainable,
                inventive thinking, Italian kitchens for luxury and elegance, and British kitchens
                for enduring charm. Every kitchen is{" "}
                <strong className="font-medium text-foreground">customisable</strong> to reflect
                your personal style.
              </p>
            </FadeUp>
          </div>

          <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {kitchenBrands.map((brand, i) => (
              <li key={brand.slug} className={CARD_OFFSETS[i] ?? ""}>
                <FadeUp delay={i * 0.12}>
                  <Link
                    to="/kitchens/$brand"
                    params={{ brand: brand.slug }}
                    className="group block border border-border bg-card transition-shadow duration-700 hover:shadow-[0_30px_60px_-30px_color-mix(in_oklab,var(--charcoal)_45%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    <RevealImage
                      photo={brand.photo}
                      delay={i * 0.12}
                      zoomOnHover
                      className="aspect-[4/4.2]"
                    />
                    <div className="p-6">
                      <p className="eyebrow text-[0.6rem] text-gold-dark">{brand.eyebrow}</p>
                      <h3 className="mt-3 text-2xl">{brand.name}</h3>
                      <p className="mt-3 text-sm leading-6 text-muted-foreground">
                        {brand.summary}
                      </p>
                      <p className="eyebrow mt-6 text-[0.6rem]">
                        Explore Collection{" "}
                        <span className="inline-block transition-transform duration-500 ease-luxe group-hover:translate-x-2">
                          →
                        </span>
                      </p>
                    </div>
                  </Link>
                </FadeUp>
              </li>
            ))}
          </ul>

          <FadeUp className="mt-16 text-center">
            <Link to="/kitchens" className="btn-uks">
              Explore All Kitchens <span className="arrow">→</span>
            </Link>
          </FadeUp>
        </div>
      </section>

      <ScrollBand />

      {/* Bedrooms */}
      <section className="bg-cream py-24 lg:py-36">
        <div
          className={`${container} grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-24`}
        >
          <div>
            <FadeUp>
              <p className="eyebrow text-muted-foreground">UKS Bedrooms</p>
            </FadeUp>
            <RevealHeading
              parts={[{ text: "Bespoke wardrobes." }]}
              className="mt-5 text-5xl md:text-6xl"
            />
            <FadeUp delay={0.15}>
              <p className="mt-3 font-serif text-2xl text-gold italic">
                Create your dream bedroom.
              </p>
              <p className="mt-7 text-[0.95rem] leading-7 text-muted-foreground">
                Our bedroom furniture pairs clean contemporary lines with considered details.
                Wardrobes are fully{" "}
                <strong className="font-medium text-foreground">customisable</strong>, so they adapt
                to the shape of your room and the way you live, with a wide choice of finishes and
                occasional pieces to complete the space.
              </p>
            </FadeUp>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <FadeUp delay={0.2}>
                <h3 className="text-xl">Wardrobe Systems</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Hinged door facades, sliding systems, and flush-coplanar sliding doors.
                </p>
              </FadeUp>
              <FadeUp delay={0.3}>
                <h3 className="text-xl">Walk-in Closets</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Fully tailored open dressing suites with integrated LED systems.
                </p>
              </FadeUp>
            </div>
            <FadeUp delay={0.35}>
              <Link to="/bedrooms" className="btn-uks mt-10">
                Explore Wardrobes <span className="arrow">→</span>
              </Link>
            </FadeUp>
          </div>
          <RevealImage photo={images.wardrobe} parallax from="left" className="aspect-[4/4.6]" />
        </div>
      </section>

      {/* Offers */}
      <section className="bg-cream pb-24 lg:pb-36">
        <div className={container}>
          <FadeUp>
            <p className="eyebrow text-muted-foreground">Exclusive Offers</p>
          </FadeUp>
          <RevealHeading
            parts={[{ text: "Current" }, { text: "offers & promotions.", accent: true }]}
            className="mt-5 text-4xl md:text-5xl"
          />
          <ul className="mt-12 grid gap-8 md:grid-cols-2">
            {homeOffers.map((offer, i) => (
              <li key={offer.id}>
                <FadeUp delay={i * 0.15} className="group h-full border border-border bg-card">
                  <div className="relative">
                    <RevealImage
                      photo={{ src: offer.image, alt: offer.title, width: 1024, height: 576 }}
                      delay={i * 0.15}
                      zoomOnHover
                      className="aspect-[16/9]"
                    />
                    <span className="eyebrow absolute top-5 left-5 bg-gold px-3 py-1.5 text-[0.6rem] text-on-image">
                      {offer.badgeLabel}
                    </span>
                  </div>
                  <div className="p-8">
                    <h3 className="text-3xl">{offer.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {offer.description}
                    </p>
                    <Link to={offer.buttonLink as "/shop" | "/contact"} className="btn-uks mt-7">
                      {offer.buttonText} <span className="arrow">→</span>
                    </Link>
                  </div>
                </FadeUp>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Appliances */}
      <section className="border-t border-border bg-background py-24 lg:py-36">
        <div className={container}>
          <FadeUp>
            <p className="eyebrow text-muted-foreground">Curated Collection</p>
          </FadeUp>
          <RevealHeading
            parts={[{ text: "Cook with confidence." }]}
            className="mt-5 text-5xl md:text-6xl"
          />
          <FadeUp delay={0.15}>
            <p className="mt-3 font-serif text-2xl text-gold italic">
              Industry leading appliances.
            </p>
            <p className="mt-7 max-w-2xl text-[0.95rem] leading-7 text-muted-foreground">
              A considered selection of premium appliances to complete your kitchen: boiling-water
              taps by <strong className="font-medium text-foreground">Quooker</strong>, cooktop
              extractor systems by <strong className="font-medium text-foreground">Bora</strong> and
              cooking appliances by <strong className="font-medium text-foreground">Miele</strong>.
            </p>
          </FadeUp>
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {homeProducts.map((item, i) => (
              <li key={item.id} className={cn(i === 1 && "md:mt-8")}>
                <FadeUp delay={i * 0.12}>
                  <Link
                    to="/shop/product/$slug"
                    params={{ slug: item.slug }}
                    className="group block border border-border bg-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    <RevealImage
                      photo={{ src: item.mainImage, alt: item.name, width: 800, height: 600 }}
                      delay={i * 0.12}
                      zoomOnHover
                      className="aspect-[4/3]"
                    />
                    <div className="p-6">
                      <p className="eyebrow text-[0.6rem] text-gold-dark">{item.brand}</p>
                      <h3 className="mt-3 text-2xl">{item.name}</h3>
                      <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted-foreground">
                        {item.description}
                      </p>
                      <p className="eyebrow mt-6 border-t border-border pt-5 text-center text-[0.6rem]">
                        View Details{" "}
                        <span className="inline-block transition-transform duration-500 ease-luxe group-hover:translate-x-2">
                          →
                        </span>
                      </p>
                    </div>
                  </Link>
                </FadeUp>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Achievements */}
      <section className="border-t border-border bg-cream py-24 lg:py-36">
        <div className={container}>
          <FadeUp>
            <p className="eyebrow text-muted-foreground">Honours & Achievements</p>
          </FadeUp>
          <RevealHeading
            parts={[
              { text: "Celebrated Milestones," },
              { text: "Award-Winning Craftsmanship.", accent: true },
            ]}
            className="mt-5 max-w-3xl text-4xl leading-tight md:text-5xl"
          />
          <FadeUp delay={0.15}>
            <p className="mt-6 max-w-xl text-[0.95rem] leading-7 text-muted-foreground">
              Discover our recognized achievements in bespoke European joinery, sustainable
              innovation, and timeless kitchen craftsmanship.
            </p>
          </FadeUp>
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {homeAchievements.map((item, i) => (
              <li key={item.id}>
                <FadeUp delay={i * 0.12} className="group h-full border border-border bg-card">
                  <RevealImage
                    photo={{ src: item.coverImage, alt: item.title, width: 1024, height: 640 }}
                    delay={i * 0.12}
                    zoomOnHover
                    className="aspect-[16/10]"
                  />
                  <div className="p-7">
                    <p className="eyebrow text-[0.6rem] text-gold-dark">Achievement</p>
                    <h3 className="mt-3 text-2xl leading-snug">{item.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {item.shortSummary}
                    </p>
                  </div>
                </FadeUp>
              </li>
            ))}
          </ul>
          <FadeUp className="mt-14 text-center">
            <Link to="/about" className="btn-uks">
              View All Achievements <span className="arrow">→</span>
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-cream pb-24 lg:pb-32">
        <ul className={`${container} grid gap-8 md:grid-cols-2`}>
          {testimonials.map((item, i) => (
            <li key={item.author}>
              <FadeUp delay={i * 0.15} className="h-full border border-border bg-card p-9">
                <blockquote className="font-serif text-2xl leading-snug italic">
                  “{item.quote}”
                </blockquote>
                <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
                  <p className="eyebrow">{item.author}</p>
                  <p className="flex gap-1 text-gold" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((n) => (
                      <Star key={n} className="size-3.5 fill-current" strokeWidth={0} />
                    ))}
                  </p>
                </div>
              </FadeUp>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand
        title={[{ text: "Ready to begin your" }, { text: "kitchen journey?", accent: true }]}
        text="Schedule a complimentary design consultation at our London studio or at your home."
      />
    </>
  );
}
