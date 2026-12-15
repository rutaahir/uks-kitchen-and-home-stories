import { createFileRoute } from "@tanstack/react-router";

import { ProductForm } from "@/components/admin/ProductForm";
import { getAdminProduct } from "@/lib/admin.functions";

export const Route = createFileRoute("/admin/products/$id")({
  loader: ({ params }) => getAdminProduct({ data: { id: params.id } }),
  head: () => ({
    meta: [{ title: "Edit Product — UKS Admin" }],
  }),
  component: EditProductPage,
});

function EditProductPage() {
  const product = Route.useLoaderData();
  if (!product) {
    return <p className="text-sm text-muted-foreground">Product not found.</p>;
  }
  return <ProductForm initial={product} />;
}
