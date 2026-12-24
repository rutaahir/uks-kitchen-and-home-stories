import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

import seedProductsJson from "./seed-products.json";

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
  price?: string;
  offerPrice?: string;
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
const LEGACY_STORE_PATH = path.join(DATA_DIR, "store.json");
const DB_PATH = process.env["DATABASE_PATH"]
  ? path.resolve(process.env["DATABASE_PATH"])
  : path.join(DATA_DIR, "uks.db");
const UPLOADS_DIR = process.env["UPLOADS_DIR"]
  ? path.resolve(process.env["UPLOADS_DIR"])
  : path.join(DATA_DIR, "uploads");

function resolveSeedImageUrl(url: string, hasLocalProductImages: boolean): string {
  if (
    !hasLocalProductImages &&
    (url.startsWith("/products/") ||
      url.startsWith("/bora_images/") ||
      url.startsWith("/siemens_images/"))
  ) {
    return `https://uks-interiors.com${url}`;
  }
  return url;
}

function seedStore(): StoreData {
  const now = new Date().toISOString();
  const hasLocalProductImages = fs.existsSync(path.resolve(process.cwd(), "public", "products"));
  const seededProducts = (seedProductsJson as Product[]).map((p) => ({
    ...p,
    mainImage: resolveSeedImageUrl(p.mainImage, hasLocalProductImages),
    gallery: (p.gallery ?? []).map((img) => resolveSeedImageUrl(img, hasLocalProductImages)),
  }));

  return {
    products: seededProducts,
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

let _db: DatabaseSync | null = null;

function getDb(): DatabaseSync {
  if (_db) return _db;

  const dbDir = path.dirname(DB_PATH);
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }

  const dbExists = fs.existsSync(DB_PATH);
  const db = new DatabaseSync(DB_PATH);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      slug TEXT NOT NULL,
      brand TEXT NOT NULL,
      subcategory TEXT NOT NULL DEFAULT '',
      mainImage TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      price TEXT NOT NULL DEFAULT '',
      offerPrice TEXT NOT NULL DEFAULT '',
      gallery TEXT NOT NULL DEFAULT '[]',
      variants TEXT NOT NULL DEFAULT '[]',
      active INTEGER NOT NULL DEFAULT 1,
      featuredInOffers INTEGER NOT NULL DEFAULT 0,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      sortOrder INTEGER NOT NULL DEFAULT 0
    );

    CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
    CREATE INDEX IF NOT EXISTS idx_products_brand ON products(brand);
    CREATE INDEX IF NOT EXISTS idx_products_active ON products(active);

    CREATE TABLE IF NOT EXISTS offers (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      badgeLabel TEXT NOT NULL,
      image TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      buttonText TEXT NOT NULL,
      buttonLink TEXT NOT NULL,
      displayOrder INTEGER NOT NULL DEFAULT 0,
      active INTEGER NOT NULL DEFAULT 1,
      createdAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS achievements (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      slug TEXT NOT NULL,
      displayOrder INTEGER NOT NULL DEFAULT 0,
      shortSummary TEXT NOT NULL DEFAULT '',
      fullStory TEXT NOT NULL DEFAULT '',
      coverImage TEXT NOT NULL,
      gallery TEXT NOT NULL DEFAULT '[]',
      status TEXT NOT NULL DEFAULT 'active',
      createdAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS inquiries (
      id TEXT PRIMARY KEY,
      kind TEXT NOT NULL,
      fullName TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      inquiryType TEXT NOT NULL,
      productName TEXT,
      contactMethod TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'New',
      createdAt TEXT NOT NULL,
      sortOrder INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);

  _db = db;

  const productCols = db.prepare("PRAGMA table_info(products)").all() as Array<{ name: string }>;
  const colNames = new Set(productCols.map((c) => c.name));
  if (!colNames.has("price")) {
    db.exec("ALTER TABLE products ADD COLUMN price TEXT NOT NULL DEFAULT ''");
  }
  if (!colNames.has("offerPrice")) {
    db.exec("ALTER TABLE products ADD COLUMN offerPrice TEXT NOT NULL DEFAULT ''");
  }

  // Migrate once from legacy data/store.json (or seed defaults) if all tables are empty.
  const row = db
    .prepare(
      `SELECT
        (SELECT COUNT(*) FROM products) +
        (SELECT COUNT(*) FROM offers) +
        (SELECT COUNT(*) FROM achievements) +
        (SELECT COUNT(*) FROM inquiries) AS total`,
    )
    .get() as { total: number };

  if (row.total === 0) {
    if (!dbExists || fs.existsSync(LEGACY_STORE_PATH)) {
      const initial = fs.existsSync(LEGACY_STORE_PATH)
        ? (JSON.parse(fs.readFileSync(LEGACY_STORE_PATH, "utf-8")) as StoreData)
        : seedStore();
      writeStoreToDb(db, initial);
    }
  }

  return db;
}

function parseJsonArray<T>(raw: string | null | undefined, fallback: T[] = []): T[] {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : fallback;
  } catch {
    return fallback;
  }
}

function writeStoreToDb(db: DatabaseSync, data: StoreData): void {
  db.exec("BEGIN IMMEDIATE");
  try {
    db.exec("DELETE FROM products");
    db.exec("DELETE FROM offers");
    db.exec("DELETE FROM achievements");
    db.exec("DELETE FROM inquiries");

    const insertProduct = db.prepare(`
      INSERT INTO products (
        id, name, slug, brand, subcategory, mainImage, description, price, offerPrice,
        gallery, variants, active, featuredInOffers, createdAt, updatedAt, sortOrder
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    data.products.forEach((p, idx) => {
      insertProduct.run(
        p.id,
        p.name,
        p.slug,
        p.brand,
        p.subcategory ?? "",
        p.mainImage,
        p.description ?? "",
        p.price ?? "",
        p.offerPrice ?? "",
        JSON.stringify(p.gallery ?? []),
        JSON.stringify(p.variants ?? []),
        p.active ? 1 : 0,
        p.featuredInOffers ? 1 : 0,
        p.createdAt,
        p.updatedAt,
        idx,
      );
    });

    const insertOffer = db.prepare(`
      INSERT INTO offers (
        id, title, badgeLabel, image, description, buttonText, buttonLink,
        displayOrder, active, createdAt
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const o of data.offers) {
      insertOffer.run(
        o.id,
        o.title,
        o.badgeLabel,
        o.image,
        o.description ?? "",
        o.buttonText,
        o.buttonLink,
        o.displayOrder,
        o.active ? 1 : 0,
        o.createdAt,
      );
    }

    const insertAchievement = db.prepare(`
      INSERT INTO achievements (
        id, title, slug, displayOrder, shortSummary, fullStory,
        coverImage, gallery, status, createdAt
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const a of data.achievements) {
      insertAchievement.run(
        a.id,
        a.title,
        a.slug,
        a.displayOrder,
        a.shortSummary ?? "",
        a.fullStory ?? "",
        a.coverImage,
        JSON.stringify(a.gallery ?? []),
        a.status,
        a.createdAt,
      );
    }

    const insertInquiry = db.prepare(`
      INSERT INTO inquiries (
        id, kind, fullName, email, phone, inquiryType, productName,
        contactMethod, message, status, createdAt, sortOrder
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    data.inquiries.forEach((inq, idx) => {
      insertInquiry.run(
        inq.id,
        inq.kind,
        inq.fullName,
        inq.email,
        inq.phone,
        inq.inquiryType,
        inq.productName ?? null,
        inq.contactMethod,
        inq.message,
        inq.status,
        inq.createdAt,
        idx,
      );
    });

    db.exec("COMMIT");
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }
}

type ProductRow = {
  id: string;
  name: string;
  slug: string;
  brand: string;
  subcategory: string;
  mainImage: string;
  description: string;
  price: string;
  offerPrice: string;
  gallery: string;
  variants: string;
  active: number;
  featuredInOffers: number;
  createdAt: string;
  updatedAt: string;
};

type OfferRow = {
  id: string;
  title: string;
  badgeLabel: string;
  image: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  displayOrder: number;
  active: number;
  createdAt: string;
};

type AchievementRow = {
  id: string;
  title: string;
  slug: string;
  displayOrder: number;
  shortSummary: string;
  fullStory: string;
  coverImage: string;
  gallery: string;
  status: string;
  createdAt: string;
};

type InquiryRow = {
  id: string;
  kind: string;
  fullName: string;
  email: string;
  phone: string;
  inquiryType: string;
  productName: string | null;
  contactMethod: string;
  message: string;
  status: string;
  createdAt: string;
};

export function readStore(): StoreData {
  const db = getDb();

  const productRows = db
    .prepare("SELECT * FROM products ORDER BY sortOrder ASC")
    .all() as ProductRow[];
  const products: Product[] = productRows.map((r) => {
    const variants = parseJsonArray<ProductVariant>(r.variants);
    return {
      id: r.id,
      name: r.name,
      slug: r.slug,
      brand: r.brand,
      subcategory: r.subcategory ?? "",
      mainImage: r.mainImage,
      description: r.description ?? "",
      ...(r.price ? { price: r.price } : {}),
      ...(r.offerPrice ? { offerPrice: r.offerPrice } : {}),
      gallery: parseJsonArray<string>(r.gallery),
      ...(variants.length > 0 ? { variants } : {}),
      active: Boolean(r.active),
      featuredInOffers: Boolean(r.featuredInOffers),
      createdAt: r.createdAt,
      updatedAt: r.updatedAt,
    };
  });

  const offerRows = db
    .prepare("SELECT * FROM offers ORDER BY displayOrder ASC")
    .all() as OfferRow[];
  const offers: OfferCard[] = offerRows.map((r) => ({
    id: r.id,
    title: r.title,
    badgeLabel: r.badgeLabel,
    image: r.image,
    description: r.description ?? "",
    buttonText: r.buttonText,
    buttonLink: r.buttonLink,
    displayOrder: Number(r.displayOrder),
    active: Boolean(r.active),
    createdAt: r.createdAt,
  }));

  const achievementRows = db
    .prepare("SELECT * FROM achievements ORDER BY displayOrder ASC")
    .all() as AchievementRow[];
  const achievements: Achievement[] = achievementRows.map((r) => ({
    id: r.id,
    title: r.title,
    slug: r.slug,
    displayOrder: Number(r.displayOrder),
    shortSummary: r.shortSummary ?? "",
    fullStory: r.fullStory ?? "",
    coverImage: r.coverImage,
    gallery: parseJsonArray<string>(r.gallery),
    status: (r.status === "draft" ? "draft" : "active") as "active" | "draft",
    createdAt: r.createdAt,
  }));

  const inquiryRows = db
    .prepare("SELECT * FROM inquiries ORDER BY sortOrder ASC")
    .all() as InquiryRow[];
  const inquiries: Inquiry[] = inquiryRows.map((r) => ({
    id: r.id,
    kind: (r.kind === "product" ? "product" : "design") as "design" | "product",
    fullName: r.fullName,
    email: r.email,
    phone: r.phone,
    inquiryType: r.inquiryType,
    ...(r.productName ? { productName: r.productName } : {}),
    contactMethod: (r.contactMethod === "whatsapp" ? "whatsapp" : "email") as "email" | "whatsapp",
    message: r.message,
    status: (r.status === "In Progress" || r.status === "Closed" ? r.status : "New") as
      | "New"
      | "In Progress"
      | "Closed",
    createdAt: r.createdAt,
  }));

  return { products, offers, achievements, inquiries };
}

export function writeStore(data: StoreData): void {
  const db = getDb();
  writeStoreToDb(db, data);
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

export type SiteSettings = {
  snowEnabled: boolean;
  santaEnabled: boolean;
};

export function getSiteSettings(): SiteSettings {
  const db = getDb();
  const rows = db
    .prepare("SELECT key, value FROM site_settings WHERE key IN (?, ?)")
    .all("snow_enabled", "santa_enabled") as Array<{ key: string; value: string }>;
  const map = new Map(rows.map((r) => [r.key, r.value]));
  return {
    snowEnabled: map.has("snow_enabled") ? map.get("snow_enabled") === "1" : true,
    santaEnabled: map.has("santa_enabled") ? map.get("santa_enabled") === "1" : true,
  };
}

export function setSnowEnabled(enabled: boolean): SiteSettings {
  const db = getDb();
  db.prepare(
    `INSERT INTO site_settings (key, value) VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
  ).run("snow_enabled", enabled ? "1" : "0");
  return getSiteSettings();
}

export function setSantaEnabled(enabled: boolean): SiteSettings {
  const db = getDb();
  db.prepare(
    `INSERT INTO site_settings (key, value) VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
  ).run("santa_enabled", enabled ? "1" : "0");
  return getSiteSettings();
}
