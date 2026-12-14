import { createFileRoute, Link } from "@tanstack/react-router";

import { FadeUp, RevealHeading, RevealImage } from "@/components/site/motion";
import { container, CtaBand } from "@/components/site/Sections";
import { appliances, offers } from "@/lib/site-data";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Premium Kitchen Appliances — UKS Interiors" },
      {
        name: "description",
        content:
          "Quooker boiling-water taps, Bora cooktop extractors and Miele cooking appliances, available through UKS Interiors.",
      },
      { property: "og:title", content: "Premium Kitchen Appliances — UKS Interiors" },
      {
        property: "og:description",
        content: "Industry leading appliances chosen to complete your kitchen.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  return (
    <>
      <section className="pt-40 pb-24 lg:pt-48 lg:pb-32">
        <div className={container}>
          <p className="eyebrow hero-fade text-muted-foreground">Curated Collection</p>
          <RevealHeading as="h1" parts={[{ text: "Cook with confidence." }]} className="mt-5 text-5xl md:text-7xl" />
          <FadeUp delay={0.15}>
            <p className="mt-3 font-serif text-2xl text-gold italic">Industry leading appliances.</p>
            <p className="mt-7 max-w-2xl text-[0.95rem] leading-7 text-muted-foreground">
              A considered selection of premium appliances to complete your kitchen. Enquire about any
              piece and our team will advise on finishes, fitting and availability.
            </p>
          </FadeUp>
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {appliances.map((item, i) => (
              <li key={item.name}>
                <FadeUp delay={i * 0.12} className="group h-full border border-border bg-card">
                  <RevealImage photo={item.photo} delay={i * 0.12} zoomOnHover className="aspect-[4/3]" />
                  <div className="p-6">
                    <p className="eyebrow text-[0.6rem] text-gold-dark">{item.brand}</p>
                    <h2 className="mt-3 text-2xl">{item.name}</h2>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.text}</p>
                    <Link to="/contact" className="btn-uks mt-6 w-full">
                      Enquire <span className="arrow">→</span>
                    </Link>
                  </div>
                </FadeUp>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border bg-cream py-24 lg:py-32">
        <div className={container}>
          <FadeUp>
            <p className="eyebrow text-muted-foreground">Exclusive Offers</p>
          </FadeUp>
          <RevealHeading
            parts={[{ text: "Current" }, { text: "offers & promotions.", accent: true }]}
            className="mt-5 text-4xl md:text-5xl"
          />
          <ul className="mt-12 grid gap-8 md:grid-cols-2">
            {offers.map((offer, i) => (
              <li key={offer.title}>
                <FadeUp delay={i * 0.15} className="group h-full border border-border bg-card">
                  <RevealImage photo={offer.photo} delay={i * 0.15} zoomOnHover className="aspect-[16/9]" />
                  <div className="p-8">
                    <p className="eyebrow text-[0.6rem] text-gold-dark">{offer.tag}</p>
                    <h3 className="mt-3 text-3xl">{offer.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{offer.text}</p>
                    <Link to="/contact" className="btn-uks mt-7">
                      Claim Offer <span className="arrow">→</span>
                    </Link>
                  </div>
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
