import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ProductPrice } from "@/components/site/ProductCard";
import { container } from "@/components/site/Sections";
import { getPublicProductBySlug, submitProductInquiry } from "@/lib/admin.functions";

export const Route = createFileRoute("/shop/product/$slug")({
  loader: ({ params }) => getPublicProductBySlug({ data: { slug: params.slug } }),
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.name} — UKS Interiors`
          : "Product Not Found — UKS Interiors",
      },
    ],
  }),
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const product = Route.useLoaderData();
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [enquireOpen, setEnquireOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [backSearch, setBackSearch] = useState<Record<string, unknown>>({});

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("uks_last_shop_search");
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, unknown>;
        if (parsed && typeof parsed === "object") {
          setBackSearch(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  if (!product) {
    return (
      <section className="pt-36 pb-24">
        <div className={container}>
          <h1 className="font-serif text-4xl">Product not found</h1>
          <Link to="/shop" className="btn-uks mt-6">
            ← Back to Appliances
          </Link>
        </div>
      </section>
    );
  }

  const gallery = Array.from(
    new Set(
      [
        product.mainImage,
        ...(product.variants ?? []).map((v) => v.image),
        ...product.gallery,
      ].filter(Boolean),
    ),
  );
  const variants = product.variants ?? [];
  const activeVariant = variants[selectedVariantIdx];
  const currentImg = activeImage || activeVariant?.image || product.mainImage;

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
          contactMethod: "email",
          productName: product.name,
          message: message.trim() || `Enquiry regarding ${product.name}`,
        },
      });
      toast.success("Product enquiry sent!");
      setEnquireOpen(false);
      setFullName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      toast.error("Please fill in all required fields");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="pt-32 pb-24 lg:pt-40">
      <div className={container}>
        <Link
          to="/shop"
          search={backSearch}
          className="text-xs font-medium tracking-[0.14em] text-gold-dark uppercase hover:underline"
        >
          ← Back to Appliances
        </Link>

        <div className="mt-8 grid gap-12 lg:grid-cols-2">
          <div>
            <div className="aspect-[4/3] overflow-hidden rounded-md border border-border bg-[#FAF8F4]">
              <img src={currentImg} alt={product.name} className="size-full object-cover" />
            </div>
            {gallery.length > 1 && (
              <div className="mt-4 flex flex-wrap gap-3">
                {gallery.map((img) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImage(img)}
                    className={`size-20 overflow-hidden rounded border ${
                      currentImg === img
                        ? "border-foreground ring-1 ring-foreground"
                        : "border-border"
                    }`}
                  >
                    <img
                      src={img}
                      alt={product.name}
                      onError={(e) => {
                        const btn = e.currentTarget.closest("button");
                        if (btn) btn.style.display = "none";
                      }}
                      className="size-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <p className="eyebrow text-gold-dark">{product.brand}</p>
            <h1 className="mt-3 font-serif text-4xl md:text-5xl">{product.name}</h1>
            {product.subcategory && (
              <p className="mt-2 text-sm text-muted-foreground">{product.subcategory}</p>
            )}
            <ProductPrice price={product.price} offerPrice={product.offerPrice} size="lg" />
            {variants.length > 0 && (
              <div className="mt-5 rounded-md border border-stone-200 bg-[#FAF8F4] p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold tracking-[0.12em] text-stone-500 uppercase">
                    FINISH:
                  </span>
                  <span className="font-semibold text-stone-900">{activeVariant?.name}</span>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  {variants.map((variant, idx) => (
                    <button
                      key={variant.id}
                      type="button"
                      title={variant.name}
                      aria-label={`Select ${variant.name} finish`}
                      onClick={() => {
                        setSelectedVariantIdx(idx);
                        setActiveImage(variant.image);
                      }}
                      className={`size-6 rounded-full border border-black/15 transition-transform ${
                        idx === selectedVariantIdx
                          ? "scale-110 ring-2 ring-[#b59363] ring-offset-2"
                          : "hover:scale-105"
                      }`}
                      style={{ backgroundColor: variant.color }}
                    />
                  ))}
                </div>
              </div>
            )}
            <div className="mt-6 border-t border-border pt-6">
              <p className="whitespace-pre-line text-[0.95rem] leading-7 text-foreground/85">
                {product.description}
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => setEnquireOpen(true)}
                className="btn-uks bg-[#161513] text-white hover:bg-[#2c2a26]"
              >
                Enquire About This Product <span className="arrow">→</span>
              </button>
              <Link to="/contact" className="btn-uks">
                Book Consultation
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={enquireOpen} onOpenChange={setEnquireOpen}>
        <DialogContent className="max-w-lg bg-white">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">Enquire about {product.name}</DialogTitle>
            <DialogDescription>
              Our team will reply with pricing, lead time, and installation options.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={onSubmit} className="mt-2 space-y-4">
            <input
              type="text"
              required
              placeholder="Full Name *"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded border border-border px-3 py-2 text-sm outline-none"
            />
            <input
              type="email"
              required
              placeholder="Email Address *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded border border-border px-3 py-2 text-sm outline-none"
            />
            <input
              type="tel"
              required
              placeholder="Phone Number *"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded border border-border px-3 py-2 text-sm outline-none"
            />
            <textarea
              rows={3}
              placeholder="Message or questions..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded border border-border px-3 py-2 text-sm outline-none"
            />
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded bg-[#161513] px-4 py-2.5 text-xs font-medium tracking-[0.14em] text-white uppercase hover:bg-[#2c2a26]"
            >
              {submitting ? "Sending..." : "Send Enquiry →"}
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
}
