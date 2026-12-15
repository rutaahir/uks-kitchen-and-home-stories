import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";

import { FadeUp, RevealHeading, RevealImage } from "@/components/site/motion";
import { container, CtaBand, PageHero } from "@/components/site/Sections";
import { kitchenBrands } from "@/lib/site-data";

export const Route = createFileRoute("/kitchens/$brand")({
  loader: ({ params }) => {
    const brand = kitchenBrands.find((item) => item.slug === params.brand);
    if (!brand) throw notFound();
    return { brand };
  },
  head: ({ loaderData }) => {
    const brand = loaderData?.brand;
    if (!brand) {
      return {
        meta: [{ title: "Kitchens — UKS Interiors" }, { name: "robots", content: "noindex" }],
      };
    }
    return {
      meta: [
        { title: `${brand.name} — UKS Interiors` },
        { name: "description", content: brand.summary },
        { property: "og:title", content: `${brand.name} — UKS Interiors` },
        { property: "og:description", content: brand.summary },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: BrandPage,
  notFoundComponent: BrandNotFound,
  errorComponent: BrandError,
});

function BrandNotFound() {
  return (
    <section className={`${container} py-48 text-center`}>
      <h1 className="text-5xl">Collection not found</h1>
      <Link to="/kitchens" className="btn-uks mt-10">
        All Kitchens <span className="arrow">→</span>
      </Link>
    </section>
  );
}

function BrandError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <section className={`${container} py-48 text-center`}>
      <h1 className="text-5xl">This page didn't load</h1>
      <Link to="/kitchens" className="btn-uks mt-10">
        All Kitchens <span className="arrow">→</span>
      </Link>
    </section>
  );
}

function BrandPage() {
  const { brand } = Route.useLoaderData();
  const others = kitchenBrands.filter((item) => item.slug !== brand.slug);
  return (
    <>
      <PageHero
        photo={brand.photo}
        eyebrow={`${brand.eyebrow} — ${brand.origin}`}
        title={[{ text: brand.name }]}
      >
        <p>{brand.summary}</p>
        <Link to="/contact" className="btn-uks btn-uks-light">
          Book a Design Consultation <span className="arrow">→</span>
        </Link>
      </PageHero>

      <section className="py-24 lg:py-32">
        <div className={`${container} grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-24`}>
          <div>
            <FadeUp>
              <p className="eyebrow text-muted-foreground">The Collection</p>
            </FadeUp>
            <RevealHeading
              parts={[{ text: "Made in" }, { text: `${brand.origin}.`, accent: true }]}
              className="mt-5 text-5xl md:text-6xl"
            />
            <FadeUp delay={0.15}>
              <p className="mt-7 max-w-lg text-[0.95rem] leading-7 text-muted-foreground">
                {brand.detail}
              </p>
              <p className="mt-4 max-w-lg text-[0.95rem] leading-7 text-muted-foreground">
                Visit our showroom to see the finishes in person, and talk through your plans with
                our studio designers.
              </p>
            </FadeUp>
          </div>
          <RevealImage photo={brand.photo} parallax className="aspect-[4/4.4]" />
        </div>
      </section>

      <section className="border-t border-border bg-cream py-24">
        <div className={container}>
          <FadeUp>
            <p className="eyebrow text-muted-foreground">More Collections</p>
          </FadeUp>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {others.map((item, i) => (
              <li key={item.slug}>
                <FadeUp delay={i * 0.12}>
                  <Link
                    to="/kitchens/$brand"
                    params={{ brand: item.slug }}
                    className="group block border border-border bg-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  >
                    <RevealImage
                      photo={item.photo}
                      delay={i * 0.12}
                      zoomOnHover
                      className="aspect-[3/2]"
                    />
                    <div className="p-6">
                      <p className="eyebrow text-[0.6rem] text-gold-dark">{item.eyebrow}</p>
                      <h3 className="mt-3 text-2xl">{item.name}</h3>
                    </div>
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
