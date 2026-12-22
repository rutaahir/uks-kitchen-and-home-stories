import { Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { submitProductInquiry } from "@/lib/admin.functions";
import type { Product } from "@/lib/admin-store.server";
import { cn } from "@/lib/utils";

function formatProductPrice(raw?: string): string | null {
  const trimmed = raw?.trim();
  if (!trimmed) return null;
  return /^[£$€]/.test(trimmed) || !/^\d/.test(trimmed) ? trimmed : `£${trimmed}`;
}

/** Renders product price & optional offer price only when a regular price is set. */
export function ProductPrice({
  price,
  offerPrice,
  size = "sm",
}: {
  price?: string | undefined;
  offerPrice?: string | undefined;
  size?: "sm" | "lg";
}) {
  const formattedPrice = formatProductPrice(price);
  if (!formattedPrice) return null;

  const formattedOffer = formatProductPrice(offerPrice);

  return (
    <div className={cn("flex flex-wrap items-baseline gap-2", size === "lg" ? "mt-4" : "mt-2.5")}>
      {formattedOffer ? (
        <>
          <span
            className={cn(
              "font-semibold text-stone-900",
              size === "lg" ? "text-2xl" : "text-base",
            )}
          >
            {formattedOffer}
          </span>
          <span
            className={cn(
              "text-stone-400 line-through",
              size === "lg" ? "text-base" : "text-xs",
            )}
          >
            {formattedPrice}
          </span>
        </>
      ) : (
        <span
          className={cn(
            "font-semibold text-stone-900",
            size === "lg" ? "text-2xl" : "text-base",
          )}
        >
          {formattedPrice}
        </span>
      )}
    </div>
  );
}

/** Shared appliance product card matching the Appliances catalog layout. */
export function ProductCard({
  item,
  onEnquire,
}: {
  item: Product;
  onEnquire: (item: Product, selectedFinish?: string) => void;
}) {
  const variants = item.variants ?? [];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeVariant = variants[selectedIdx];
  const displayImage = activeVariant?.image || item.mainImage;
  const finishText = activeVariant ? `${activeVariant.name} Finish` : item.subcategory;

  return (
    <li className="group flex flex-col justify-between rounded-md border border-stone-200 bg-white p-5 transition-shadow hover:shadow-md">
      <div>
        <Link
          to="/shop/product/$slug"
          params={{ slug: item.slug }}
          className="block aspect-[4/3] overflow-hidden rounded bg-[#FAF8F4]"
        >
          <img
            src={displayImage}
            alt={item.name}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        <p className="mt-4 text-[10px] font-semibold tracking-[0.14em] text-gold-dark uppercase">
          {item.brand}
        </p>
        <h3 className="mt-1 font-serif text-lg leading-snug text-stone-900">
          <Link
            to="/shop/product/$slug"
            params={{ slug: item.slug }}
            className="hover:text-gold-dark"
          >
            {item.name}
          </Link>
        </h3>
        {finishText && <p className="mt-0.5 text-xs text-stone-500">{finishText}</p>}
        <ProductPrice price={item.price} offerPrice={item.offerPrice} />

        {variants.length > 0 ? (
          <div className="mt-3 rounded border border-stone-200/80 bg-[#FAF8F4] p-3">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="text-[10px] font-semibold tracking-[0.12em] text-stone-500 uppercase">
                FINISH:
              </span>
              <span className="font-semibold text-stone-900">{activeVariant?.name}</span>
            </div>
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              {variants.map((variant, idx) => (
                <button
                  key={variant.id}
                  type="button"
                  title={variant.name}
                  aria-label={`Select ${variant.name} finish`}
                  onClick={() => setSelectedIdx(idx)}
                  className={cn(
                    "size-5 rounded-full border border-black/15 transition-transform",
                    idx === selectedIdx
                      ? "scale-110 ring-2 ring-[#b59363] ring-offset-2"
                      : "hover:scale-105",
                  )}
                  style={{ backgroundColor: variant.color }}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-3 rounded border border-stone-200/80 bg-[#FAF8F4] p-3">
            <p className="text-[9px] font-semibold tracking-[0.14em] text-stone-500 uppercase">
              OVERVIEW:
            </p>
            <p className="mt-1 line-clamp-2 text-xs leading-5 text-stone-700">{item.description}</p>
          </div>
        )}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2.5">
        <Link
          to="/shop/product/$slug"
          params={{ slug: item.slug }}
          className="inline-flex items-center justify-center rounded border border-stone-900 px-3 py-2 text-[10px] font-semibold tracking-[0.14em] text-stone-900 uppercase transition-colors hover:bg-stone-100"
        >
          DETAILS
        </Link>
        <button
          type="button"
          onClick={() => onEnquire(item, activeVariant?.name)}
          className="inline-flex items-center justify-center rounded bg-[#161513] px-3 py-2 text-[10px] font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#2c2a26]"
        >
          ENQUIRE
        </button>
      </div>
    </li>
  );
}

/** Modal dialog for submitting a product enquiry from a ProductCard. */
export function ProductEnquiryDialog({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [contactMethod, setContactMethod] = useState<"email" | "whatsapp">("email");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!product) return;
    setSubmitting(true);
    try {
      await submitProductInquiry({
        data: {
          fullName,
          email,
          phone,
          contactMethod,
          productName: product.name,
          message:
            message.trim() || `I would like more information and pricing for ${product.name}.`,
        },
      });
      toast.success("Enquiry sent! Our team will be in touch shortly.");
      setFullName("");
      setEmail("");
      setPhone("");
      setMessage("");
      onClose();
    } catch {
      toast.error("Please check all required fields and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={Boolean(product)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-lg bg-white">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">Enquire about {product?.name}</DialogTitle>
          <DialogDescription>
            Submit your details and our Ruislip showroom team will advise on finishes, fitting and
            availability.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="mt-2 space-y-4">
          <input
            type="text"
            required
            placeholder="Full Name *"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded border border-border px-3 py-2 text-sm outline-none focus:border-foreground"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="email"
              required
              placeholder="Email Address *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded border border-border px-3 py-2 text-sm outline-none focus:border-foreground"
            />
            <input
              type="tel"
              required
              placeholder="Phone Number *"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded border border-border px-3 py-2 text-sm outline-none focus:border-foreground"
            />
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="text-muted-foreground">Preferred contact:</span>
            <label className="flex items-center gap-1.5">
              <input
                type="radio"
                checked={contactMethod === "email"}
                onChange={() => setContactMethod("email")}
              />
              Email
            </label>
            <label className="flex items-center gap-1.5">
              <input
                type="radio"
                checked={contactMethod === "whatsapp"}
                onChange={() => setContactMethod("whatsapp")}
              />
              WhatsApp
            </label>
          </div>
          <textarea
            rows={3}
            placeholder="Tell us about your project or questions..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded border border-border px-3 py-2 text-sm outline-none focus:border-foreground"
          />
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded bg-[#161513] px-4 py-2.5 text-xs font-medium tracking-[0.14em] text-white uppercase hover:bg-[#2c2a26] disabled:opacity-60"
          >
            {submitting ? "Sending..." : "Send Product Enquiry →"}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
