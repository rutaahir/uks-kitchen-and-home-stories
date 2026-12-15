import { createFileRoute, Link } from "@tanstack/react-router";

import { FadeUp, RevealHeading, RevealImage } from "@/components/site/motion";
import { container, CtaBand, PageHero } from "@/components/site/Sections";
import { images } from "@/lib/site-data";

export const Route = createFileRoute("/bedrooms")({
  head: () => ({
    meta: [
      { title: "Bespoke Bedrooms & Wardrobes — UKS Interiors" },
      {
        name: "description",
        content:
          "Fitted wardrobes, sliding systems and tailored dressing rooms designed by UKS Interiors.",
      },
      { property: "og:title", content: "Bespoke Bedrooms & Wardrobes — UKS Interiors" },
      {
        property: "og:description",
        content: "Floor-to-ceiling fitted storage and dressing rooms, designed with precision.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BedroomsPage,
});

const BLOCKS = [
  {
    eyebrow: "Storage",
    title: "Fitted Wardrobes",
    text: "Floor-to-ceiling fitted storage that maximises every inch — designed with precision and elegance.",
    points: [
      "Hinged door facades, sliding systems, and flush-coplanar sliding doors.",
      "A wide choice of finishes, handles and accessories.",
    ],
    photo: images.wardrobe,
  },
  {
    eyebrow: "Dressing",
    title: "Dressing Rooms",
    text: "A dedicated space for your wardrobe, designed around how you live and what you love.",
    points: ["Fully tailored open dressing suites with integrated LED systems."],
    photo: images.dressingRoom,
  },
];

function BedroomsPage() {
  return (
    <>
      <PageHero
        photo={images.bedroomHero}
        eyebrow="UKS Bedrooms"
        title={[{ text: "Create your" }, { text: "dream bedroom.", accent: true }]}
      >
        <p>
          Contemporary lines, considered details and fully customisable wardrobes that adapt to the
          shape of your room.
        </p>
      </PageHero>

      <section className="py-24 lg:py-32">
        <ul className={`${container} space-y-24 lg:space-y-32`}>
          {BLOCKS.map((block, i) => (
            <li key={block.title} className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-24">
              <RevealImage
                photo={block.photo}
                parallax
                from={i % 2 === 0 ? "left" : "bottom"}
                className={`aspect-[4/3.4] ${i % 2 === 1 ? "lg:order-2" : ""}`}
              />
              <div>
                <FadeUp>
                  <p className="eyebrow text-gold-dark">{block.eyebrow}</p>
                </FadeUp>
                <RevealHeading
                  parts={[{ text: block.title }]}
                  className="mt-5 text-5xl md:text-6xl"
                />
                <FadeUp delay={0.15}>
                  <p className="mt-6 max-w-lg text-[0.95rem] leading-7 text-muted-foreground">
                    {block.text}
                  </p>
                  <ul className="mt-6 max-w-lg space-y-3 border-t border-border pt-6 text-sm leading-6 text-muted-foreground">
                    {block.points.map((point) => (
                      <li key={point} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                        <span className="text-gold">—</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className="btn-uks mt-9">
                    Enquire Now <span className="arrow">→</span>
                  </Link>
                </FadeUp>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand
        title={[{ text: "Begin your bedroom" }, { text: "transformation.", accent: true }]}
        text="Schedule a complimentary consultation with our bedroom design specialists."
      />
    </>
  );
}
