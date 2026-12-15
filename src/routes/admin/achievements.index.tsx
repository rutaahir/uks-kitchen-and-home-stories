import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { Award, ExternalLink, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import { deleteAdminAchievement, listAdminAchievements } from "@/lib/admin.functions";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/achievements/")({
  loader: () => listAdminAchievements(),
  head: () => ({
    meta: [{ title: "Achievements & Awards — UKS Admin" }],
  }),
  component: AdminAchievementsPage,
});

function AdminAchievementsPage() {
  const achievements = Route.useLoaderData();
  const router = useRouter();
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return achievements;
    return achievements.filter(
      (a) => a.title.toLowerCase().includes(q) || a.shortSummary.toLowerCase().includes(q),
    );
  }, [achievements, search]);

  async function handleDelete(id: string, title: string) {
    if (!window.confirm(`Delete achievement "${title}"?`)) return;
    await deleteAdminAchievement({ data: { id } });
    toast.success("Achievement deleted");
    await router.invalidate();
  }

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-5">
        <div>
          <h1 className="flex items-center gap-2 font-serif text-3xl font-medium text-stone-900">
            <Award className="size-6 text-[#8B6B43]" strokeWidth={1.6} />
            Achievements &amp; Awards
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Manage achievements, honours, and accolades displayed on the About Us page. (
            {achievements.length} total)
          </p>
        </div>
        <Link
          to="/admin/achievements/new"
          className="inline-flex items-center gap-2 rounded-lg bg-[#8B6B43] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#755835]"
        >
          <Plus className="size-4" />
          Add Achievement
        </Link>
      </div>

      <div className="rounded-xl border border-stone-200 bg-white p-4 shadow-2xs">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search achievements by name or description..."
            className="w-full rounded-lg border border-stone-300 bg-stone-50/50 py-2.5 pr-4 pl-10 text-sm text-stone-900 placeholder:text-stone-400 outline-none focus:border-[#8B6B43] focus:bg-white focus:ring-2 focus:ring-[#8B6B43]/15"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-stone-200 bg-stone-50 text-[11px] font-semibold tracking-[0.12em] text-stone-600 uppercase">
              <tr>
                <th className="px-5 py-3.5">COVER</th>
                <th className="px-5 py-3.5">TITLE &amp; SLUG</th>
                <th className="px-5 py-3.5">SHORT DESCRIPTION</th>
                <th className="px-5 py-3.5">GALLERY</th>
                <th className="px-5 py-3.5">STATUS</th>
                <th className="px-5 py-3.5 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {filtered.map((item) => (
                <tr key={item.id} className="transition-colors hover:bg-stone-50/80">
                  <td className="px-5 py-3.5">
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className="h-12 w-16 rounded-md border border-stone-200 object-cover"
                    />
                  </td>
                  <td className="px-5 py-3.5">
                    <p className="font-semibold text-stone-900">{item.title}</p>
                    <p className="mt-0.5 text-xs text-stone-500">/{item.slug}</p>
                  </td>
                  <td className="max-w-md px-5 py-3.5 text-xs leading-5 text-stone-600">
                    <p className="line-clamp-2">{item.shortSummary}</p>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="rounded-md bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700">
                      {item.gallery.length} photos
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={cn(
                        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold",
                        item.status === "active"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-stone-200 text-stone-700",
                      )}
                    >
                      {item.status === "active" ? "Active" : "Draft"}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <Link
                        to="/about"
                        className="inline-flex items-center gap-1 rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100"
                      >
                        <ExternalLink className="size-3.5" /> View
                      </Link>
                      <Link
                        to="/admin/achievements/$id"
                        params={{ id: item.id }}
                        className="inline-flex items-center gap-1 rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100"
                      >
                        <Pencil className="size-3.5" /> Edit
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id, item.title)}
                        className="inline-flex items-center gap-1 rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="size-3.5" /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
