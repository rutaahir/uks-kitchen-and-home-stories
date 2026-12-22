import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { getAdminSession, loginAdmin } from "@/lib/admin.functions";

export const Route = createFileRoute("/admin/login")({
  beforeLoad: async () => {
    const session = await getAdminSession();
    if (session.authenticated) {
      throw redirect({ to: "/admin" });
    }
  },
  head: () => ({
    meta: [{ title: "Admin Login — UKS Interiors" }],
  }),
  component: AdminLoginPage,
});

function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@uks-interiors.com");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await loginAdmin({ data: { email, password } });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      toast.success("Welcome back to UKS Admin");
      await navigate({ to: "/admin" });
    } catch {
      setError("Unable to sign in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FBF9F6] px-4 py-12">
      <div className="w-full max-w-md rounded-xl border border-border/70 bg-white p-8 shadow-sm md:p-10">
        <p className="text-[10px] font-medium tracking-[0.2em] text-muted-foreground uppercase">
          UKS INTERIORS ADMINISTRATIVE PORTAL
        </p>
        <h1 className="mt-2 font-serif text-3xl text-foreground">
          Admin <span className="text-[#9e7d4f] italic">Login.</span>
        </h1>

        <form onSubmit={onSubmit} className="mt-7 space-y-5">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-[10px] font-medium tracking-[0.16em] text-muted-foreground uppercase"
            >
              EMAIL ADDRESS *
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-md border border-border bg-[#EEF3FE] px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-[#9e7d4f]"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-[10px] font-medium tracking-[0.16em] text-muted-foreground uppercase"
            >
              PASSWORD *
            </label>
            <div className="relative mt-2">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                required
                placeholder="Enter password (default: admin123)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-md border border-border bg-[#EEF3FE] py-2.5 pr-10 pl-3.5 text-sm text-foreground outline-none focus:border-[#9e7d4f]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground transition-colors hover:text-foreground"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p className="rounded-md bg-destructive/10 px-3 py-2 text-xs text-destructive">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-[#161513] px-5 py-3 text-[11px] font-medium tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#2a2824] disabled:opacity-60"
          >
            {submitting ? "SIGNING IN..." : "ACCESS DASHBOARD →"}
          </button>
        </form>
      </div>

      <p className="mt-6 text-[11px] text-muted-foreground">
        Secured with HttpOnly Cookies &amp; lockout protection.
      </p>
    </div>
  );
}
