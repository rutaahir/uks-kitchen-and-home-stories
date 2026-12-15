import { createFileRoute } from "@tanstack/react-router";

import { FadeUp, RevealHeading, RevealImage } from "@/components/site/motion";
import { container, CtaBand, PageHero } from "@/components/site/Sections";
import { getPublicCatalog } from "@/lib/admin.functions";
import { images } from "@/lib/site-data";

export const Route = createFileRoute("/about")({
  loader: () => getPublicCatalog(),
  head: () => ({
    meta: [
      { title: "About Us — UKS Interiors" },
      {
        name: "description",
        content:
          "Superior service and personalised attention: the story, achievements and craftsmanship behind UKS Interiors.",
      },
      { property: "og:title", content: "About Us — UKS Interiors" },
      {
        property: "og:description",
        content: "Superior service, personalised attention and award-winning craftsmanship.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const PILLARS = [
  {
    title: "Bespoke Tailoring",
    text: "Every kitchen and wardrobe is engineered to the exact millimeter of your space, celebrating individuality and tailored lifestyle flows.",
  },
  {
    title: "European Heritage",
    text: "Direct partnerships with Germany's Leicht, the Netherlands' Keller, Italy's Novacucina, and our bespoke traditional British kitchens bring authentic pedigree into your home.",
  },
  {
    title: "Seamless Turnkey Care",
    text: "From initial 3D architectural renders to final appliance commissioning and white-glove handover, your peace of mind is guaranteed.",
  },
];

function AboutPage() {
  const { achievements } = Route.useLoaderData();
  return (
    <>
      <PageHero
        photo={images.pageHero}
        eyebrow="About Us"
        title={[{ text: "Superior service," }, { text: "personalized attention.", accent: true }]}
      >
        <p>
          We started with the simple idea of bringing the best from us to you. From our founder to
          our front-line workers, we put lots of love and careful thought into all we do.
        </p>
      </PageHero>

      <section className="py-24 lg:py-32">
        <div className={container}>
          <FadeUp>
            <p className="eyebrow text-muted-foreground">Our Achievements & Milestones</p>
          </FadeUp>
          <RevealHeading
            parts={[
              { text: "Distinction in Design," },
              { text: "Proven Excellence.", accent: true },
            ]}
            className="mt-5 max-w-3xl text-4xl leading-tight md:text-6xl"
          />
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {achievements.map((item, i) => (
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
        </div>
      </section>

      <section className="bg-charcoal py-24 text-on-image lg:py-32">
        <div className={`${container} max-w-4xl text-center`}>
          <RevealHeading
            parts={[{ text: "The Future is" }, { text: "Sustainable.", accent: true }]}
            className="text-5xl md:text-7xl"
          />
          <FadeUp delay={0.2}>
            <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-on-image/75">
              We prioritize eco-friendly German & Italian manufacturing lines, certified FSC timber,
              and energy-saving kitchen technology that endure for generations without compromise.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className={container}>
          <FadeUp>
            <p className="eyebrow text-muted-foreground">Quality Craftsmanship</p>
          </FadeUp>
          <RevealHeading
            parts={[{ text: "Distinctive and" }, { text: "Bold.", accent: true }]}
            className="mt-5 text-5xl md:text-6xl"
          />
          <ul className="mt-14 grid gap-10 md:grid-cols-3">
            {PILLARS.map((pillar, i) => (
              <li key={pillar.title}>
                <FadeUp delay={i * 0.12} className="border-t border-foreground pt-7">
                  <p className="font-serif text-xl text-gold italic">0{i + 1}</p>
                  <h3 className="mt-3 text-3xl">{pillar.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-muted-foreground">{pillar.text}</p>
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
