import { createFileRoute } from "@tanstack/react-router";

import { OfferForm } from "@/components/admin/OfferForm";

export const Route = createFileRoute("/admin/offers/new")({
  head: () => ({
    meta: [{ title: "Add New Offer Card — UKS Admin" }],
  }),
  component: () => <OfferForm />,
});
