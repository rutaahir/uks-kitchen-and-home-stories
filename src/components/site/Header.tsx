import { Link, useLocation } from "@tanstack/react-router";
import { ChevronDown, Menu } from "lucide-react";
import { useEffect, useState } from "react";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { kitchenBrands } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const LOGO_SRC = "/images/uks-logo.png";

// Pages that open on a pale background, where the header must be solid from the start.
const LIGHT_TOP_ROUTES = ["/contact", "/shop", "/projects", "/about"];

const BEDROOM_LINKS = [
  { label: "Wardrobes Overview", category: null },
  { label: "Hinged Doors", category: "hinged-doors" },
  { label: "Sliding Doors", category: "sliding-doors" },
  { label: "Flush Sliding", category: "flush-sliding" },
  { label: "Walk-In", category: "walk-in" },
  { label: "Accessories", category: "accessories" },
] as const;

const LINKS = [
  { label: "Appliances", to: "/shop" },
  { label: "Projects", to: "/projects" },
  { label: "About Us", to: "/about" },
  { label: "Contact Us", to: "/contact" },
] as const;

const linkClass = "eyebrow link-underline py-2 outline-hidden";

export function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid =
    scrolled ||
    LIGHT_TOP_ROUTES.includes(pathname) ||
    pathname.startsWith("/shop/") ||
    pathname.startsWith("/bedrooms/wardrobes/");

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500",
        solid
          ? "bg-background/95 text-foreground shadow-[0_1px_0_0_var(--border)] backdrop-blur-md"
          : "bg-transparent text-on-image",
      )}
    >
      <div
        className={cn(
          "mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)_auto] items-center gap-6 px-6 transition-[height] duration-500 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:px-10",
          solid ? "h-16" : "h-20",
        )}
      >
        <Link
          to="/"
          aria-label="UKS Interiors home"
          className="hero-fade inline-flex w-fit [--d:-0.9s]"
        >
          <img
            src={LOGO_SRC}
            alt="UKS Interiors"
            width={631}
            height={250}
            className={cn(
              "h-9 w-auto transition-[filter] duration-500",
              solid ? "logo-dark" : "logo-light",
            )}
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center justify-center gap-9 lg:flex">
          <div className="group relative">
            <Link to="/kitchens" className={cn(linkClass, "inline-flex items-center gap-1.5")}>
              Kitchens
              <ChevronDown className="size-3 transition-transform duration-500 group-focus-within:rotate-180 group-hover:rotate-180" />
            </Link>
            <div className="invisible absolute top-full left-1/2 -translate-x-1/2 translate-y-2 pt-4 opacity-0 transition-all duration-500 ease-luxe group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <ul className="min-w-56 border border-border bg-background py-3 text-foreground shadow-xl">
                {kitchenBrands.map((brand) => (
                  <li key={brand.slug}>
                    <Link
                      to="/kitchens/$brand"
                      params={{ brand: brand.slug }}
                      className="block px-6 py-2.5 text-[0.8rem] tracking-wide transition-[color,padding] duration-300 hover:pl-8 hover:text-gold-dark focus-visible:pl-8 focus-visible:text-gold-dark focus-visible:outline-hidden"
                    >
                      {brand.short}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="group relative">
            <Link to="/bedrooms" className={cn(linkClass, "inline-flex items-center gap-1.5")}>
              Bedrooms
              <ChevronDown className="size-3 transition-transform duration-500 group-focus-within:rotate-180 group-hover:rotate-180" />
            </Link>
            <div className="invisible absolute top-full left-1/2 -translate-x-1/2 translate-y-2 pt-4 opacity-0 transition-all duration-500 ease-luxe group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <ul className="min-w-56 border border-border bg-background py-3 text-foreground shadow-xl">
                {BEDROOM_LINKS.map((item) => (
                  <li key={item.label}>
                    {item.category ? (
                      <Link
                        to="/bedrooms/wardrobes/$category"
                        params={{ category: item.category }}
                        className="block px-6 py-2.5 text-[0.75rem] tracking-[0.1em] uppercase transition-[color,padding] duration-300 hover:pl-8 hover:text-gold-dark focus-visible:pl-8 focus-visible:text-gold-dark focus-visible:outline-hidden"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <Link
                        to="/bedrooms/wardrobes"
                        className="block px-6 py-2.5 text-[0.75rem] tracking-[0.1em] uppercase transition-[color,padding] duration-300 hover:pl-8 hover:text-gold-dark focus-visible:pl-8 focus-visible:text-gold-dark focus-visible:outline-hidden"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {LINKS.map((link) => (
            <Link key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/shop"
            className={cn("btn-uks hidden px-6 py-3 lg:inline-flex", !solid && "btn-uks-light")}
          >
            Shop Now
          </Link>
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className="inline-flex size-11 items-center justify-center lg:hidden"
            >
              <Menu className="size-6" strokeWidth={1.25} />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[86vw] max-w-sm overflow-y-auto bg-background p-8"
            >
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <SheetDescription className="sr-only">Site navigation</SheetDescription>
              <img
                src={LOGO_SRC}
                alt="UKS Interiors"
                width={631}
                height={250}
                className="logo-dark h-8 w-auto"
              />
              <nav aria-label="Mobile" className="mt-10 flex flex-col">
                <SheetClose asChild>
                  <Link to="/kitchens" className="border-b border-border py-4 font-serif text-2xl">
                    Kitchens
                  </Link>
                </SheetClose>
                <ul className="border-b border-border py-3 pl-4">
                  {kitchenBrands.map((brand) => (
                    <li key={brand.slug}>
                      <SheetClose asChild>
                        <Link
                          to="/kitchens/$brand"
                          params={{ brand: brand.slug }}
                          className="block py-2 text-sm text-muted-foreground"
                        >
                          {brand.short}
                        </Link>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
                <SheetClose asChild>
                  <Link to="/bedrooms" className="border-b border-border py-4 font-serif text-2xl">
                    Bedrooms
                  </Link>
                </SheetClose>
                <ul className="border-b border-border py-3 pl-4">
                  {BEDROOM_LINKS.map((item) => (
                    <li key={item.label}>
                      <SheetClose asChild>
                        {item.category ? (
                          <Link
                            to="/bedrooms/wardrobes/$category"
                            params={{ category: item.category }}
                            className="block py-2 text-sm text-muted-foreground"
                          >
                            {item.label}
                          </Link>
                        ) : (
                          <Link
                            to="/bedrooms/wardrobes"
                            className="block py-2 text-sm text-muted-foreground"
                          >
                            {item.label}
                          </Link>
                        )}
                      </SheetClose>
                    </li>
                  ))}
                </ul>
                {LINKS.map((link) => (
                  <SheetClose asChild key={link.to}>
                    <Link to={link.to} className="border-b border-border py-4 font-serif text-2xl">
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Link to="/shop" className="btn-uks btn-uks-solid mt-8">
                    Shop Now
                  </Link>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
