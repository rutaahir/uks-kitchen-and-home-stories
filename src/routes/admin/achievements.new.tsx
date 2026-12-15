import { createFileRoute } from "@tanstack/react-router";

import { AchievementForm } from "@/components/admin/AchievementForm";

export const Route = createFileRoute("/admin/achievements/new")({
  head: () => ({
    meta: [{ title: "Create Achievement — UKS Admin" }],
  }),
  component: () => <AchievementForm />,
});
