import { createFileRoute, Link } from "@tanstack/react-router";

import { FadeUp, RevealHeading, RevealImage } from "@/components/site/motion";
import { container } from "@/components/site/Sections";

export const Route = createFileRoute("/bedrooms/")({
  head: () => ({
    meta: [
      { title: "Bespoke Bedrooms & Wardrobes — UKS Interiors" },
      {
        name: "description",
        content:
          "Bespoke fitted bedroom furniture, hinged doors, sliding doors, flush sliding, walk-in wardrobes and dressing rooms by UKS Interiors.",
      },
      { property: "og:title", content: "Bespoke Bedrooms & Wardrobes — UKS Interiors" },
      {
        property: "og:description",
        content: "Spaces made for restful living — fitted wardrobes and dressing rooms.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BedroomsPage,
});

const BEDROOM_SECTIONS = [
  {
    id: "wardrobes-overview",
    tag: "STORAGE",
    title: "Fitted Wardrobes",
    desc: "Floor-to-ceiling fitted storage that maximises every inch — designed with precision and elegance.",
    img: "/images/bedrooms/bedroom-hero.jpg",
    cta: "EXPLORE COLLECTIONS",
    href: "#hinged-doors",
  },
  {
    id: "dressing-rooms",
    tag: "DRESSING",
    title: "Dressing Rooms",
    desc: "A dedicated space for your wardrobe, designed around how you live and what you love.",
    img: "/images/bedrooms/dressing-room.jpg",
    cta: "ENQUIRE NOW",
    href: "/contact",
  },
];

const WARDROBE_COLLECTIONS = [
  {
    id: "hinged-doors",
    tag: "HINGED DOORS",
    title: "Hinged Door Wardrobes",
    desc: "Classic and contemporary full-height hinged doors in matte lacquer, glass, and natural wood veneers with soft-close precision.",
    img: "/images/wardrobe.webp",
  },
  {
    id: "sliding-doors",
    tag: "SLIDING DOORS",
    title: "Sliding Door Wardrobes",
    desc: "Space-saving gliding door systems with refined metallic profiles, tinted glass, and seamless floor-to-ceiling proportions.",
    img: "/images/bedrooms/bedroom-hero.jpg",
  },
  {
    id: "flush-sliding",
    tag: "FLUSH SLIDING",
    title: "Flush Sliding Wardrobes",
    desc: "Coplanar flush-fitting sliding doors that align on a single architectural plane when closed for effortless minimalism.",
    img: "/images/bedrooms/dressing-room.jpg",
  },
  {
    id: "walk-in",
    tag: "WALK-IN",
    title: "Walk-In Wardrobes",
    desc: "Open modular dressing rooms with illuminated shelving, island drawers, and tailored storage zones crafted around your collection.",
    img: "/images/dressing-room.webp",
  },
  {
    id: "accessories",
    tag: "ACCESSORIES",
    title: "Wardrobe Accessories",
    desc: "Pull-out trouser racks, velvet-lined jewellery trays, LED sensor rails, and leather-trimmed organisers for every detail.",
    img: "/images/wardrobe.webp",
  },
];

function BedroomsPage() {
  return (
    <>
      <section className="relative flex h-[82vh] min-h-[560px] flex-col justify-between overflow-hidden bg-charcoal text-white">
        <img
          src="/images/bedrooms/bedroom-hero.jpg"
          alt="Luxury bespoke bedroom by UKS Interiors"
          className="absolute inset-0 size-full object-cover object-center brightness-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/65" />

        <div className={`${container} relative z-10 pt-28 lg:pt-32`}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-white/85">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <span className="text-white">Bedrooms</span>
          </nav>
        </div>

        <div className={`${container} relative z-10 pb-14 lg:pb-20`}>
          <FadeUp>
            <p className="eyebrow text-white/80">BEDROOMS &amp; DRESSING</p>
          </FadeUp>
          <RevealHeading
            as="h1"
            parts={[{ text: "Spaces made for" }, { text: "restful living.", accent: true }]}
            className="mt-3 text-4xl text-white md:text-6xl lg:text-7xl"
          />
          <FadeUp delay={0.15}>
            <p className="mt-4 max-w-2xl text-[0.95rem] leading-7 text-white/85">
              Bespoke fitted bedroom furniture designed around your space, your wardrobe and your
              life.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <ul className={`${container} space-y-24 lg:space-y-28`}>
          {BEDROOM_SECTIONS.map((item, i) => (
            <li
              id={item.id}
              key={item.id}
              className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20"
            >
              <RevealImage
                photo={{ src: item.img, alt: item.title, width: 1200, height: 900 }}
                parallax
                className={i % 2 === 1 ? "aspect-[4/3] lg:order-2" : "aspect-[4/3]"}
              />
              <FadeUp className={i % 2 === 1 ? "lg:order-1" : ""}>
                <p className="eyebrow text-gold-dark">{item.tag}</p>
                <h2 className="mt-4 font-serif text-4xl md:text-5xl">{item.title}</h2>
                <p className="mt-5 max-w-md text-[0.95rem] leading-7 text-muted-foreground">
                  {item.desc}
                </p>
                {item.href.startsWith("#") ? (
                  <Link to="/bedrooms/wardrobes" className="btn-uks mt-8">
                    {item.cta} <span className="arrow">→</span>
                  </Link>
                ) : (
                  <Link to="/contact" className="btn-uks mt-8">
                    {item.cta} <span className="arrow">→</span>
                  </Link>
                )}
              </FadeUp>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-border bg-cream py-20 lg:py-28">
        <div className={container}>
          <FadeUp>
            <p className="eyebrow text-muted-foreground">WARDROBE SYSTEMS</p>
          </FadeUp>
          <RevealHeading
            parts={[{ text: "Tailored" }, { text: "wardrobe collections.", accent: true }]}
            className="mt-4 text-4xl md:text-5xl"
          />

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {WARDROBE_COLLECTIONS.map((col, i) => (
              <FadeUp key={col.id} delay={(i % 3) * 0.1}>
                <article
                  id={col.id}
                  className="group flex h-full scroll-mt-24 flex-col border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <RevealImage
                    photo={{ src: col.img, alt: col.title, width: 1200, height: 800 }}
                    delay={(i % 3) * 0.1}
                    zoomOnHover
                    className="aspect-[16/10]"
                  />
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="eyebrow text-[0.6rem] text-gold-dark">{col.tag}</p>
                      <h3 className="mt-2 font-serif text-2xl text-foreground">{col.title}</h3>
                      <p className="mt-2.5 text-sm leading-6 text-muted-foreground">{col.desc}</p>
                    </div>
                    <Link
                      to="/bedrooms/wardrobes/$category"
                      params={{ category: col.id }}
                      className="btn-uks mt-6 w-full justify-center"
                    >
                      EXPLORE COLLECTION <span className="arrow">→</span>
                    </Link>
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
