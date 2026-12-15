import {
  createFileRoute,
  Link,
  Outlet,
  redirect,
  useLocation,
  useNavigate,
} from "@tanstack/react-router";
import { Award, Home, LogOut, Mail, ShoppingBag, Tag } from "lucide-react";
import { toast } from "sonner";

import { getAdminSession, logoutAdmin } from "@/lib/admin.functions";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  beforeLoad: async ({ location }) => {
    if (location.pathname === "/admin/login") return;
    const session = await getAdminSession();
    if (!session.authenticated) {
      throw redirect({ to: "/admin/login" });
    }
  },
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

  if (pathname === "/admin/login") {
    return <Outlet />;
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

        <div className="space-y-1 border-t border-stone-200 p-3.5">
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
