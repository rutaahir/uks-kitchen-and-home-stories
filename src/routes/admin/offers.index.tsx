import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { Pencil, Plus, Tag, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { deleteAdminOffer, listAdminOffers } from "@/lib/admin.functions";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/offers/")({
  loader: () => listAdminOffers(),
  head: () => ({
    meta: [{ title: "Home Page Offer Cards — UKS Admin" }],
  }),
  component: AdminOffersPage,
});

function AdminOffersPage() {
  const offers = Route.useLoaderData();
  const router = useRouter();

  async function handleDelete(id: string, title: string) {
    if (!window.confirm(`Delete offer "${title}"?`)) return;
    await deleteAdminOffer({ data: { id } });
    toast.success("Offer card deleted");
    await router.invalidate();
  }

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-5">
        <div>
          <h1 className="font-serif text-3xl font-medium text-stone-900">Home Page Offer Cards</h1>
          <p className="mt-1 text-sm text-stone-600">
            Manage the 2 promotional offer cards displayed side-by-side in one row on the Home page.
          </p>
        </div>
        <Link
          to="/admin/offers/new"
          className="inline-flex items-center gap-2 rounded-lg bg-[#8B6B43] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-white uppercase shadow-xs transition-colors hover:bg-[#755835]"
        >
          <Plus className="size-4" />
          ADD OFFER CARD
        </Link>
      </div>

      {offers.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-stone-200 bg-white px-6 py-16 text-center shadow-2xs">
          <Tag className="size-8 text-[#8B6B43]" strokeWidth={1.6} />
          <p className="mt-3 text-sm font-medium text-stone-600">No offer cards found.</p>
          <Link
            to="/admin/offers/new"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#8B6B43] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-white uppercase hover:bg-[#755835]"
          >
            <Plus className="size-4" />
            CREATE FIRST OFFER CARD
          </Link>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-stone-200 bg-white shadow-2xs"
            >
              <div>
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[10px] font-semibold tracking-[0.12em] text-[#8B6B43] uppercase">
                      #{offer.displayOrder} · {offer.badgeLabel}
                    </span>
                    <span
                      className={cn(
                        "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold",
                        offer.active
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-stone-200 text-stone-700",
                      )}
                    >
                      {offer.active ? "Active" : "Hidden"}
                    </span>
                  </div>
                  <h2 className="mt-2 line-clamp-2 font-serif text-lg leading-snug text-stone-900">
                    {offer.title}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-stone-600">
                    {offer.description}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone-200 px-4 py-3 text-[11px]">
                <span className="truncate text-stone-600">
                  <strong className="text-stone-900">{offer.buttonText}</strong> →{" "}
                  {offer.buttonLink}
                </span>
                <div className="flex items-center gap-1.5">
                  <Link
                    to="/admin/offers/$id"
                    params={{ id: offer.id }}
                    className="inline-flex items-center gap-1 rounded-md border border-stone-300 bg-white px-2.5 py-1 font-medium text-stone-800 hover:bg-stone-100"
                  >
                    <Pencil className="size-3" /> Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDelete(offer.id, offer.title)}
                    className="inline-flex items-center gap-1 rounded-md border border-stone-300 bg-white px-2.5 py-1 font-medium text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="size-3" /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
