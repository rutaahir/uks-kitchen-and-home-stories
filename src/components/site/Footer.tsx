import { Link } from "@tanstack/react-router";

import { contact } from "@/lib/site-data";

const LOGO_SRC = "/images/uks-logo.png";

const EXPLORE = [
  { label: "Kitchens", to: "/kitchens" },
  { label: "Bedrooms", to: "/bedrooms" },
  { label: "Projects", to: "/projects" },
  { label: "About Us", to: "/about" },
  { label: "Contact Us", to: "/contact" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-border bg-cream">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:px-10">
        <div>
          <Link to="/" aria-label="UKS Interiors home" className="inline-flex">
            <img
              src={LOGO_SRC}
              alt="UKS Interiors"
              width={631}
              height={250}
              loading="lazy"
              className="logo-dark h-10 w-auto"
            />
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-7 text-foreground/80">
            We started with the simple idea of bringing the best from us to you. From our founder to
            our front-line workers, we put lots of love and careful thought into all we do. We hope
            you enjoy all we have to offer, and share the experience with others.
          </p>
        </div>
        <div>
          <p className="eyebrow">Explore</p>
          <ul className="mt-5 space-y-3">
            {EXPLORE.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="link-underline font-serif text-lg">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow">Showroom</p>
          <address className="mt-5 space-y-2 text-sm not-italic">
            <p>{contact.street}</p>
            <p>{contact.town}</p>
            {contact.phones.map((phone) => (
              <p key={phone.href}>
                <a href={phone.href} className="link-underline">
                  {phone.label}
                </a>
              </p>
            ))}
            <p>
              <a href={`mailto:${contact.email}`} className="link-underline">
                {contact.email}
              </a>
            </p>
          </address>
        </div>
        <div>
          <p className="eyebrow">Follow</p>
          <ul className="mt-5 space-y-3 text-sm">
            {contact.social.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-6 py-6 text-xs text-foreground/70 lg:px-10">
          <p>© {new Date().getFullYear()} UKS Interiors. All rights reserved.</p>
          <p>
            Developed by{" "}
            <a
              href="https://www.technoadviser.com"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline font-medium text-foreground"
            >
              Technoadviser
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
