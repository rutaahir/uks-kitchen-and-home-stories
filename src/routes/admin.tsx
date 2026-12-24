import {
  createFileRoute,
  Link,
  Outlet,
  redirect,
  useLocation,
  useNavigate,
  useRouter,
} from "@tanstack/react-router";
import { Award, Gift, Home, LogOut, Mail, ShoppingBag, Snowflake, Tag } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import {
  getAdminSession,
  getPublicSiteSettings,
  logoutAdmin,
  setAdminSantaEnabled,
  setAdminSnowEnabled,
} from "@/lib/admin.functions";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  beforeLoad: async ({ location }) => {
    if (location.pathname === "/admin/login") return;
    const session = await getAdminSession();
    if (!session.authenticated) {
      throw redirect({ to: "/admin/login" });
    }
  },
  loader: () => getPublicSiteSettings(),
  component: AdminLayout,
});

const NAV_ITEMS = [
  {
    label: "Products",
    to: "/admin" as const,
    icon: ShoppingBag,
    match: ["/admin", "/admin/products"],
  },
  { label: "Offers", to: "/admin/offers" as const, icon: Tag, match: ["/admin/offers"] },
  {
    label: "Achievements",
    to: "/admin/achievements" as const,
    icon: Award,
    match: ["/admin/achievements"],
  },
  { label: "Inquiries", to: "/admin/inquiries" as const, icon: Mail, match: ["/admin/inquiries"] },
];

function AdminLayout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const router = useRouter();
  const initialSettings = Route.useLoaderData();
  const [snowEnabled, setSnowEnabled] = useState(initialSettings?.snowEnabled ?? true);
  const [togglingSnow, setTogglingSnow] = useState(false);
  const [santaEnabled, setSantaEnabled] = useState(initialSettings?.santaEnabled ?? true);
  const [togglingSanta, setTogglingSanta] = useState(false);

  if (pathname === "/admin/login") {
    return <Outlet />;
  }

  async function handleToggleSnow() {
    if (togglingSnow) return;
    const next = !snowEnabled;
    setTogglingSnow(true);
    setSnowEnabled(next);
    try {
      const res = await setAdminSnowEnabled({ data: { enabled: next } });
      setSnowEnabled(res.snowEnabled);
      await router.invalidate();
      toast.success(
        res.snowEnabled ? "Winter snow animation turned ON" : "Winter snow animation turned OFF",
      );
    } catch {
      setSnowEnabled(!next);
      toast.error("Could not update snow animation setting");
    } finally {
      setTogglingSnow(false);
    }
  }

  async function handleToggleSanta() {
    if (togglingSanta) return;
    const next = !santaEnabled;
    setTogglingSanta(true);
    setSantaEnabled(next);
    try {
      const res = await setAdminSantaEnabled({ data: { enabled: next } });
      setSantaEnabled(res.santaEnabled);
      await router.invalidate();
      toast.success(
        res.santaEnabled ? "Santa sleigh banner turned ON" : "Santa sleigh banner turned OFF",
      );
    } catch {
      setSantaEnabled(!next);
      toast.error("Could not update Santa sleigh setting");
    } finally {
      setTogglingSanta(false);
    }
  }

  async function handleLogout() {
    await logoutAdmin();
    toast.success("Logged out");
    await navigate({ to: "/admin/login" });
  }

  return (
    <div className="flex min-h-screen bg-[#F7F4EF] text-stone-900">
      <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col justify-between border-r border-stone-200 bg-white shadow-[1px_0_0_0_rgba(0,0,0,0.03)]">
        <div>
          <div className="border-b border-stone-200 px-6 py-5">
            <Link to="/admin" className="font-serif text-2xl tracking-[0.22em] text-stone-900">
              U K S
            </Link>
            <p className="mt-1 text-[10px] font-medium tracking-[0.18em] text-[#8B6B43] uppercase">
              Admin Studio
            </p>
          </div>
          <nav className="space-y-1.5 p-3.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active =
                item.to === "/admin"
                  ? pathname === "/admin" || pathname.startsWith("/admin/products")
                  : item.match.some((prefix) => pathname.startsWith(prefix));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm transition-all",
                    active
                      ? "bg-[#F5EFE6] font-semibold text-[#8B6B43] shadow-2xs ring-1 ring-[#8B6B43]/15"
                      : "font-medium text-stone-600 hover:bg-stone-100 hover:text-stone-900",
                  )}
                >
                  <Icon className="size-4 shrink-0" strokeWidth={1.8} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 border-t border-stone-200 p-3.5">
          <button
            type="button"
            role="switch"
            aria-checked={snowEnabled}
            disabled={togglingSnow}
            onClick={handleToggleSnow}
            className={cn(
              "flex w-full items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors disabled:opacity-60",
              snowEnabled
                ? "border-[#8B6B43]/30 bg-[#F5EFE6] text-stone-900"
                : "border-stone-200 bg-stone-50 text-stone-600 hover:bg-stone-100",
            )}
          >
            <span className="flex items-center gap-2.5 font-medium">
              <Snowflake
                className={cn("size-4 shrink-0", snowEnabled ? "text-[#8B6B43]" : "text-stone-400")}
                strokeWidth={1.8}
              />
              Winter Snow
            </span>
            <span
              className={cn(
                "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors",
                snowEnabled ? "bg-[#8B6B43]" : "bg-stone-300",
              )}
            >
              <span
                className={cn(
                  "inline-block size-3.5 rounded-full bg-white shadow-xs transition-transform",
                  snowEnabled ? "translate-x-4.5" : "translate-x-1",
                )}
              />
            </span>
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={santaEnabled}
            disabled={togglingSanta}
            onClick={handleToggleSanta}
            className={cn(
              "flex w-full items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors disabled:opacity-60",
              santaEnabled
                ? "border-[#8B6B43]/30 bg-[#F5EFE6] text-stone-900"
                : "border-stone-200 bg-stone-50 text-stone-600 hover:bg-stone-100",
            )}
          >
            <span className="flex items-center gap-2.5 font-medium">
              <Gift
                className={cn("size-4 shrink-0", santaEnabled ? "text-[#8B6B43]" : "text-stone-400")}
                strokeWidth={1.8}
              />
              Santa Banner
            </span>
            <span
              className={cn(
                "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors",
                santaEnabled ? "bg-[#8B6B43]" : "bg-stone-300",
              )}
            >
              <span
                className={cn(
                  "inline-block size-3.5 rounded-full bg-white shadow-xs transition-transform",
                  santaEnabled ? "translate-x-4.5" : "translate-x-1",
                )}
              />
            </span>
          </button>

          <Link
            to="/"
            className="flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-900"
          >
            <Home className="size-4" strokeWidth={1.8} />
            Back to Home
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-left text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
          >
            <LogOut className="size-4" strokeWidth={1.8} />
            Logout
          </button>
        </div>
      </aside>

      <div className="min-w-0 flex-1 px-6 py-8 lg:px-10 lg:py-9">
        <Outlet />
      </div>
    </div>
  );
}
