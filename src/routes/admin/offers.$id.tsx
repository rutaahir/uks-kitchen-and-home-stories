import { createFileRoute } from "@tanstack/react-router";

import { OfferForm } from "@/components/admin/OfferForm";
import { getAdminOffer } from "@/lib/admin.functions";

export const Route = createFileRoute("/admin/offers/$id")({
  loader: ({ params }) => getAdminOffer({ data: { id: params.id } }),
  head: () => ({
    meta: [{ title: "Edit Offer Card — UKS Admin" }],
  }),
  component: EditOfferPage,
});

function EditOfferPage() {
  const offer = Route.useLoaderData();
  if (!offer) return <p className="text-sm text-muted-foreground">Offer card not found.</p>;
  return <OfferForm initial={offer} />;
}
