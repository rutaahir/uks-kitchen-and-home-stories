import crypto from "node:crypto";
import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader, setResponseHeader } from "@tanstack/react-start/server";
import { z } from "zod";

import type { Achievement, Inquiry, OfferCard, Product } from "./admin-store.server";

async function requireAdmin() {
  const { verifySessionFromCookieHeader } = await import("./admin-auth.server");
  const cookieHeader = getRequestHeader("cookie") ?? null;
  const session = verifySessionFromCookieHeader(cookieHeader);
  if (!session) {
    throw new Error("Unauthorized");
  }
  return session;
}

export const getAdminSession = createServerFn({ method: "GET" }).handler(async () => {
  const { verifySessionFromCookieHeader } = await import("./admin-auth.server");
  const cookieHeader = getRequestHeader("cookie") ?? null;
  const session = verifySessionFromCookieHeader(cookieHeader);
  return { authenticated: Boolean(session), email: session?.email ?? null };
});

export const loginAdmin = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      email: z.string().email(),
      password: z.string().min(1),
    }),
  )
  .handler(async ({ data }) => {
    const { checkAndRecordLogin, createSessionCookie } = await import("./admin-auth.server");
    const result = checkAndRecordLogin(data.email, data.password);
    if (!result.ok) {
      return { ok: false as const, error: result.error };
    }
    setResponseHeader("Set-Cookie", createSessionCookie(result.email));
    return { ok: true as const, email: result.email };
  });

export const logoutAdmin = createServerFn({ method: "POST" }).handler(async () => {
  const { clearSessionCookie } = await import("./admin-auth.server");
  setResponseHeader("Set-Cookie", clearSessionCookie());
  return { ok: true as const };
});

export const uploadAdminImage = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      fileName: z.string().min(1),
      base64Data: z.string().min(1),
    }),
  )
  .handler(async ({ data }) => {
    await requireAdmin();
    const { saveUploadedImage } = await import("./admin-store.server");
    const url = saveUploadedImage(data.fileName, data.base64Data);
    return { url };
  });

// --- Public Catalog ---

export const getPublicCatalog = createServerFn({ method: "GET" }).handler(async () => {
  const { readStore } = await import("./admin-store.server");
  const store = readStore();
  return {
    products: store.products.filter((p) => p.active),
    offers: store.offers.filter((o) => o.active).sort((a, b) => a.displayOrder - b.displayOrder),
    achievements: store.achievements
      .filter((a) => a.status === "active")
      .sort((a, b) => a.displayOrder - b.displayOrder),
  };
});

export const getPublicProductBySlug = createServerFn({ method: "GET" })
  .inputValidator(z.object({ slug: z.string().min(1) }))
  .handler(async ({ data }) => {
    const { readStore } = await import("./admin-store.server");
    const store = readStore();
    return store.products.find((p) => p.slug === data.slug && p.active) ?? null;
  });

// --- Admin Products ---

export const listAdminProducts = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin();
  const { readStore } = await import("./admin-store.server");
  return readStore().products;
});

export const getAdminProduct = createServerFn({ method: "GET" })
  .inputValidator(z.object({ id: z.string().min(1) }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { readStore } = await import("./admin-store.server");
    return readStore().products.find((p) => p.id === data.id) ?? null;
  });

const variantInputSchema = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(1),
  color: z.string().trim().min(1),
  image: z.string().trim().min(1),
});

const productInputSchema = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(1, "Product name is required"),
  slug: z.string().trim().min(1, "Slug is required"),
  brand: z.string().trim().min(1, "Brand is required"),
  subcategory: z.string().trim().default(""),
  mainImage: z.string().trim().min(1, "Main display photo is required"),
  description: z.string().trim().min(1, "Description is required"),
  price: z.string().trim().default(""),
  offerPrice: z.string().trim().default(""),
  gallery: z.array(z.string()).default([]),
  variants: z.array(variantInputSchema).default([]),
  active: z.boolean().default(true),
  featuredInOffers: z.boolean().default(false),
});

export const saveAdminProduct = createServerFn({ method: "POST" })
  .inputValidator(productInputSchema)
  .handler(async ({ data }) => {
    await requireAdmin();
    const { readStore, writeStore } = await import("./admin-store.server");
    const store = readStore();
    const now = new Date().toISOString();

    if (data.id) {
      const idx = store.products.findIndex((p) => p.id === data.id);
      if (idx === -1) throw new Error("Product not found");
      const existing = store.products[idx]!;
      const updated: Product = {
        ...existing,
        name: data.name,
        slug: data.slug,
        brand: data.brand.toUpperCase(),
        subcategory: data.subcategory,
        mainImage: data.mainImage,
        description: data.description,
        price: data.price,
        offerPrice: data.offerPrice,
        gallery: data.gallery,
        variants: data.variants,
        active: data.active,
        featuredInOffers: data.featuredInOffers,
        updatedAt: now,
      };
      store.products[idx] = updated;
      writeStore(store);
      return updated;
    }

    const created: Product = {
      id: crypto.randomUUID(),
      name: data.name,
      slug: data.slug,
      brand: data.brand.toUpperCase(),
      subcategory: data.subcategory,
      mainImage: data.mainImage,
      description: data.description,
      price: data.price,
      offerPrice: data.offerPrice,
      gallery: data.gallery,
      variants: data.variants,
      active: data.active,
      featuredInOffers: data.featuredInOffers,
      createdAt: now,
      updatedAt: now,
    };
    store.products.unshift(created);
    writeStore(store);
    return created;
  });

export const deleteAdminProduct = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().min(1) }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { readStore, writeStore } = await import("./admin-store.server");
    const store = readStore();
    store.products = store.products.filter((p) => p.id !== data.id);
    writeStore(store);
    return { ok: true as const };
  });

// --- Admin Offers ---

export const listAdminOffers = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin();
  const { readStore } = await import("./admin-store.server");
  return readStore().offers.sort((a, b) => a.displayOrder - b.displayOrder);
});

export const getAdminOffer = createServerFn({ method: "GET" })
  .inputValidator(z.object({ id: z.string().min(1) }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { readStore } = await import("./admin-store.server");
    return readStore().offers.find((o) => o.id === data.id) ?? null;
  });

const offerInputSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(1, "Offer title is required"),
  badgeLabel: z.string().trim().default("EXCLUSIVE OFFER"),
  image: z.string().trim().min(1, "Offer card image is required"),
  description: z.string().trim().min(1, "Description is required"),
  buttonText: z.string().trim().default("EXPLORE OFFER"),
  buttonLink: z.string().trim().default("/shop"),
  displayOrder: z.number().int().min(1).default(1),
  active: z.boolean().default(true),
});

export const saveAdminOffer = createServerFn({ method: "POST" })
  .inputValidator(offerInputSchema)
  .handler(async ({ data }) => {
    await requireAdmin();
    const { readStore, writeStore } = await import("./admin-store.server");
    const store = readStore();
    const now = new Date().toISOString();

    if (data.id) {
      const idx = store.offers.findIndex((o) => o.id === data.id);
      if (idx === -1) throw new Error("Offer not found");
      const updated: OfferCard = {
        ...store.offers[idx]!,
        title: data.title,
        badgeLabel: data.badgeLabel || "EXCLUSIVE OFFER",
        image: data.image,
        description: data.description,
        buttonText: data.buttonText || "EXPLORE OFFER",
        buttonLink: data.buttonLink || "/shop",
        displayOrder: data.displayOrder,
        active: data.active,
      };
      store.offers[idx] = updated;
      writeStore(store);
      return updated;
    }

    const created: OfferCard = {
      id: crypto.randomUUID(),
      title: data.title,
      badgeLabel: data.badgeLabel || "EXCLUSIVE OFFER",
      image: data.image,
      description: data.description,
      buttonText: data.buttonText || "EXPLORE OFFER",
      buttonLink: data.buttonLink || "/shop",
      displayOrder: data.displayOrder,
      active: data.active,
      createdAt: now,
    };
    store.offers.push(created);
    writeStore(store);
    return created;
  });

export const deleteAdminOffer = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().min(1) }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { readStore, writeStore } = await import("./admin-store.server");
    const store = readStore();
    store.offers = store.offers.filter((o) => o.id !== data.id);
    writeStore(store);
    return { ok: true as const };
  });

// --- Admin Achievements ---

export const listAdminAchievements = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin();
  const { readStore } = await import("./admin-store.server");
  return readStore().achievements.sort((a, b) => a.displayOrder - b.displayOrder);
});

export const getAdminAchievement = createServerFn({ method: "GET" })
  .inputValidator(z.object({ id: z.string().min(1) }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { readStore } = await import("./admin-store.server");
    return readStore().achievements.find((a) => a.id === data.id) ?? null;
  });

const achievementInputSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(1, "Achievement title is required"),
  slug: z.string().trim().min(1, "URL slug is required"),
  displayOrder: z.number().int().min(0).default(0),
  shortSummary: z.string().trim().min(1, "Short summary is required"),
  fullStory: z.string().trim().min(1, "Comprehensive story is required"),
  coverImage: z.string().trim().min(1, "Cover photo is required"),
  gallery: z.array(z.string()).default([]),
  status: z.enum(["active", "draft"]).default("active"),
});

export const saveAdminAchievement = createServerFn({ method: "POST" })
  .inputValidator(achievementInputSchema)
  .handler(async ({ data }) => {
    await requireAdmin();
    const { readStore, writeStore } = await import("./admin-store.server");
    const store = readStore();
    const now = new Date().toISOString();

    if (data.id) {
      const idx = store.achievements.findIndex((a) => a.id === data.id);
      if (idx === -1) throw new Error("Achievement not found");
      const updated: Achievement = {
        ...store.achievements[idx]!,
        title: data.title,
        slug: data.slug,
        displayOrder: data.displayOrder,
        shortSummary: data.shortSummary,
        fullStory: data.fullStory,
        coverImage: data.coverImage,
        gallery: data.gallery,
        status: data.status,
      };
      store.achievements[idx] = updated;
      writeStore(store);
      return updated;
    }

    const created: Achievement = {
      id: crypto.randomUUID(),
      title: data.title,
      slug: data.slug,
      displayOrder: data.displayOrder,
      shortSummary: data.shortSummary,
      fullStory: data.fullStory,
      coverImage: data.coverImage,
      gallery: data.gallery,
      status: data.status,
      createdAt: now,
    };
    store.achievements.push(created);
    writeStore(store);
    return created;
  });

export const deleteAdminAchievement = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().min(1) }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { readStore, writeStore } = await import("./admin-store.server");
    const store = readStore();
    store.achievements = store.achievements.filter((a) => a.id !== data.id);
    writeStore(store);
    return { ok: true as const };
  });

// --- Admin Inquiries ---

export const listAdminInquiries = createServerFn({ method: "GET" }).handler(async () => {
  await requireAdmin();
  const { readStore } = await import("./admin-store.server");
  return readStore().inquiries.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
});

export const updateAdminInquiryStatus = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      id: z.string().min(1),
      status: z.enum(["New", "In Progress", "Closed"]),
    }),
  )
  .handler(async ({ data }) => {
    await requireAdmin();
    const { readStore, writeStore } = await import("./admin-store.server");
    const store = readStore();
    const idx = store.inquiries.findIndex((i) => i.id === data.id);
    if (idx !== -1) {
      store.inquiries[idx] = { ...store.inquiries[idx]!, status: data.status };
      writeStore(store);
    }
    return { ok: true as const };
  });

export const deleteAdminInquiry = createServerFn({ method: "POST" })
  .inputValidator(z.object({ id: z.string().min(1) }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { readStore, writeStore } = await import("./admin-store.server");
    const store = readStore();
    store.inquiries = store.inquiries.filter((i) => i.id !== data.id);
    writeStore(store);
    return { ok: true as const };
  });

export const submitProductInquiry = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      fullName: z.string().trim().min(2),
      email: z.string().trim().email(),
      phone: z.string().trim().min(7),
      contactMethod: z.enum(["email", "whatsapp"]),
      productName: z.string().trim().min(1),
      message: z.string().trim().min(5),
    }),
  )
  .handler(async ({ data }) => {
    const { readStore, writeStore } = await import("./admin-store.server");
    const store = readStore();
    const inquiry: Inquiry = {
      id: crypto.randomUUID(),
      kind: "product",
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      inquiryType: "Premium Kitchen Appliances",
      productName: data.productName,
      contactMethod: data.contactMethod,
      message: data.message,
      status: "New",
      createdAt: new Date().toISOString(),
    };
    store.inquiries.unshift(inquiry);
    writeStore(store);
    return { ok: true as const };
  });

// --- Site Settings (Winter Snow Animation) ---

export const getPublicSiteSettings = createServerFn({ method: "GET" }).handler(async () => {
  const { getSiteSettings } = await import("./admin-store.server");
  return getSiteSettings();
});

export const setAdminSnowEnabled = createServerFn({ method: "POST" })
  .inputValidator(z.object({ enabled: z.boolean() }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { setSnowEnabled } = await import("./admin-store.server");
    return setSnowEnabled(data.enabled);
  });

export const setAdminSantaEnabled = createServerFn({ method: "POST" })
  .inputValidator(z.object({ enabled: z.boolean() }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { setSantaEnabled } = await import("./admin-store.server");
    return setSantaEnabled(data.enabled);
  });
