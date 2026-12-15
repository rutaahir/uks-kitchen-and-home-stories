import { createFileRoute } from "@tanstack/react-router";

import { AchievementForm } from "@/components/admin/AchievementForm";
import { getAdminAchievement } from "@/lib/admin.functions";

export const Route = createFileRoute("/admin/achievements/$id")({
  loader: ({ params }) => getAdminAchievement({ data: { id: params.id } }),
  head: () => ({
    meta: [{ title: "Edit Achievement — UKS Admin" }],
  }),
  component: EditAchievementPage,
});

function EditAchievementPage() {
  const item = Route.useLoaderData();
  if (!item) return <p className="text-sm text-muted-foreground">Achievement not found.</p>;
  return <AchievementForm initial={item} />;
}
