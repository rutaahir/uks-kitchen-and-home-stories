import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

export type ProductVariant = {
  id: string;
  name: string;
  color: string;
  image: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  brand: string;
  subcategory: string;
  mainImage: string;
  description: string;
  gallery: string[];
  variants?: ProductVariant[];
  active: boolean;
  featuredInOffers: boolean;
  createdAt: string;
  updatedAt: string;
};

export type OfferCard = {
  id: string;
  title: string;
  badgeLabel: string;
  image: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  displayOrder: number;
  active: boolean;
  createdAt: string;
};

export type Achievement = {
  id: string;
  title: string;
  slug: string;
  displayOrder: number;
  shortSummary: string;
  fullStory: string;
  coverImage: string;
  gallery: string[];
  status: "active" | "draft";
  createdAt: string;
};

export type Inquiry = {
  id: string;
  kind: "design" | "product";
  fullName: string;
  email: string;
  phone: string;
  inquiryType: string;
  productName?: string;
  contactMethod: "email" | "whatsapp";
  message: string;
  status: "New" | "In Progress" | "Closed";
  createdAt: string;
};

export type StoreData = {
  products: Product[];
  offers: OfferCard[];
  achievements: Achievement[];
  inquiries: Inquiry[];
};

const DATA_DIR = path.resolve(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "store.json");
const UPLOADS_DIR = path.join(DATA_DIR, "uploads");

function seedStore(): StoreData {
  const now = new Date().toISOString();
  return {
    products: [
      {
        id: crypto.randomUUID(),
        name: "Quooker Flex Round",
        slug: "quooker-flex-round",
        brand: "QUOOKER",
        subcategory: "Boiling-Water Taps",
        mainImage: "/images/quooker-flex-round.webp",
        description:
          "One tap for cold, hot and boiling water, with a flexible pull-out hose for extra reach around the sink.",
        gallery: ["/images/quooker-flex-round.webp"],
        active: true,
        featuredInOffers: false,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: crypto.randomUUID(),
        name: "BORA Professional 3.0",
        slug: "bora-professional-3-0",
        brand: "BORA",
        subcategory: "Hobs & Induction",
        mainImage: "/images/bora-professional.webp",
        description:
          "A high-quality BORA cooktop extractor in a premium design with an intuitive control knob that stays whisper quiet at full power.",
        gallery: ["/images/bora-professional.webp"],
        active: true,
        featuredInOffers: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: crypto.randomUUID(),
        name: "Miele DGC 7460 HC Pro",
        slug: "miele-dgc-7460-hc-pro",
        brand: "MIELE",
        subcategory: "Ovens & Steam",
        mainImage: "/images/miele-dgc7460.webp",
        description:
          "A combination steam oven in stainless steel with a clear text display, DualSteam technology and sensor controls.",
        gallery: ["/images/miele-dgc7460.webp"],
        active: true,
        featuredInOffers: false,
        createdAt: now,
        updatedAt: now,
      },
    ],
    offers: [
      {
        id: crypto.randomUUID(),
        title: "Complimentary Bora Extraction Upgrade",
        badgeLabel: "EXCLUSIVE OFFER",
        image: "/images/kitchen-contemporary.webp",
        description:
          "Enjoy a complimentary extraction upgrade on selected German architectural kitchens when you book your design consultation this season.",
        buttonText: "CLAIM OFFER",
        buttonLink: "/contact",
        displayOrder: 1,
        active: true,
        createdAt: now,
      },
      {
        id: crypto.randomUUID(),
        title: "Curated Appliance Package Savings",
        badgeLabel: "SEASONAL EVENT",
        image: "/images/kitchen-luxury.webp",
        description:
          "Save on bundled Quooker boiling-water taps, Miele ovens, and Bora hobs with any full bespoke kitchen installation.",
        buttonText: "EXPLORE APPLIANCES",
        buttonLink: "/shop",
        displayOrder: 2,
        active: true,
        createdAt: now,
      },
    ],
    achievements: [
      {
        id: crypto.randomUUID(),
        title: "Luxury Kitchen Design Excellence Award",
        slug: "luxury-kitchen-design-excellence-award",
        displayOrder: 1,
        shortSummary:
          "Honoured with national acclaim for architectural kitchen symmetry, bespoke joinery, and German engineering integration.",
        fullStory:
          "Honoured with national acclaim for architectural kitchen symmetry, bespoke joinery, and German engineering integration.\n\nOur Ruislip design studio works closely with homeowners and architects to deliver spaces that balance timeless material warmth with precision functionality.",
        coverImage: "/images/kitchen-luxury.webp",
        gallery: ["/images/kitchen-luxury.webp", "/images/hero-1.webp"],
        status: "active",
        createdAt: now,
      },
      {
        id: crypto.randomUUID(),
        title: "Master Craftsmanship in European Cabinetry",
        slug: "master-craftsmanship-european-cabinetry",
        displayOrder: 2,
        shortSummary:
          "Recognized for flawless installation standards, bespoke finishes, and decades of artisanal kitchen execution.",
        fullStory:
          "Recognized for flawless installation standards, bespoke finishes, and decades of artisanal kitchen execution.\n\nEvery Leicht, Keller, Novacucina and bespoke traditional kitchen is measured, fitted and finished by our dedicated installation craftsmen.",
        coverImage: "/images/kitchen-contemporary.webp",
        gallery: ["/images/kitchen-contemporary.webp", "/images/hero-2.webp"],
        status: "active",
        createdAt: now,
      },
      {
        id: crypto.randomUUID(),
        title: "Sustainable Architecture & Innovation Trophy",
        slug: "sustainable-architecture-innovation-trophy",
        displayOrder: 3,
        shortSummary:
          "Celebrated for eco-conscious materials, carbon-neutral manufacturing partners, and long-lasting residential durability.",
        fullStory:
          "Celebrated for eco-conscious materials, carbon-neutral manufacturing partners, and long-lasting residential durability.\n\nWe partner exclusively with European manufacturers committed to certified timber, low-emission lacquers and enduring build quality.",
        coverImage: "/images/project-1.webp",
        gallery: ["/images/project-1.webp", "/images/hero-3.webp"],
        status: "active",
        createdAt: now,
      },
    ],
    inquiries: [],
  };
}

export function readStore(): StoreData {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    const initial = seedStore();
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), "utf-8");
    return initial;
  }
  const raw = fs.readFileSync(STORE_PATH, "utf-8");
  return JSON.parse(raw) as StoreData;
}

export function writeStore(data: StoreData): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), "utf-8");
}

export function saveUploadedImage(fileName: string, base64Data: string): string {
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
  const cleaned = base64Data.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, "");
  const safeName = fileName.replace(/[^a-zA-Z0-9._-]/g, "-").toLowerCase();
  const finalName = `${Date.now()}-${safeName}`;
  const outPath = path.join(UPLOADS_DIR, finalName);
  fs.writeFileSync(outPath, Buffer.from(cleaned, "base64"));
  return `/api/uploads/${finalName}`;
}
