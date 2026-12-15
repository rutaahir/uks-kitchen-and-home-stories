import { createFileRoute, useRouter } from "@tanstack/react-router";
import { Calendar, Mail, MessageCircle, Phone, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import {
  deleteAdminInquiry,
  listAdminInquiries,
  updateAdminInquiryStatus,
} from "@/lib/admin.functions";
import type { Inquiry } from "@/lib/admin-store.server";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/inquiries")({
  loader: () => listAdminInquiries(),
  head: () => ({
    meta: [{ title: "Inquiries Queue — UKS Admin" }],
  }),
  component: AdminInquiriesPage,
});

function AdminInquiriesPage() {
  const inquiries = Route.useLoaderData();
  const router = useRouter();
  const [tab, setTab] = useState<"design" | "product">("design");

  const filtered = useMemo(() => inquiries.filter((i) => i.kind === tab), [inquiries, tab]);

  async function onStatusChange(id: string, status: Inquiry["status"]) {
    await updateAdminInquiryStatus({ data: { id, status } });
    toast.success(`Status updated to ${status}`);
    await router.invalidate();
  }

  async function onDelete(id: string) {
    if (!window.confirm("Delete this inquiry?")) return;
    await deleteAdminInquiry({ data: { id } });
    toast.success("Inquiry deleted");
    await router.invalidate();
  }

  function formatWhatsAppUrl(phone: string, name: string) {
    const digits = phone.replace(/[^0-9]/g, "");
    const text = encodeURIComponent(
      `Hello ${name}, thank you for contacting UKS Interiors regarding your enquiry.`,
    );
    return `https://wa.me/${digits}?text=${text}`;
  }

  return (
    <div className="w-full space-y-6">
      <div className="border-b border-stone-200 pb-5">
        <h1 className="font-serif text-3xl font-medium text-stone-900">Inquiries Queue</h1>
        <p className="mt-1 text-sm text-stone-600">
          Review customer consultations and product leads. Total in queue: {inquiries.length}
        </p>
      </div>

      <div className="flex gap-2.5">
        <button
          type="button"
          onClick={() => setTab("design")}
          className={cn(
            "rounded-lg px-4 py-2 text-xs font-semibold transition-colors",
            tab === "design"
              ? "bg-[#8B6B43] text-white shadow-xs"
              : "border border-stone-300 bg-white text-stone-700 hover:bg-stone-100",
          )}
        >
          Design Inquiries
        </button>
        <button
          type="button"
          onClick={() => setTab("product")}
          className={cn(
            "rounded-lg px-4 py-2 text-xs font-semibold transition-colors",
            tab === "product"
              ? "bg-[#8B6B43] text-white shadow-xs"
              : "border border-stone-300 bg-white text-stone-700 hover:bg-stone-100",
          )}
        >
          Product Inquiries
        </button>
      </div>

      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-stone-200 bg-white p-12 text-center text-sm text-stone-500 shadow-2xs">
            No {tab} inquiries yet. Submissions from Contact Us or Appliances will appear here.
          </div>
        ) : (
          filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-stone-200 bg-white p-6 shadow-2xs"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="font-serif text-xl font-medium text-stone-900">{item.fullName}</h2>
                  <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs font-medium text-stone-600">
                    <span className="inline-flex items-center gap-1.5">
                      <Mail className="size-3.5 text-stone-400" /> {item.email}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="size-3.5 text-stone-400" /> {item.phone}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="size-3.5 text-stone-400" />{" "}
                      {new Date(item.createdAt).toLocaleString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    aria-label="Inquiry status"
                    value={item.status}
                    onChange={(e) =>
                      void onStatusChange(item.id, e.target.value as Inquiry["status"])
                    }
                    className={cn(
                      "rounded-md border border-stone-300 px-3 py-1.5 text-xs font-semibold outline-none",
                      item.status === "New"
                        ? "bg-emerald-100 text-emerald-800"
                        : item.status === "In Progress"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-stone-200 text-stone-700",
                    )}
                  >
                    <option value="New">New</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Closed">Closed</option>
                  </select>
                  <button
                    type="button"
                    aria-label="Delete inquiry"
                    onClick={() => void onDelete(item.id)}
                    className="rounded-md p-2 text-stone-500 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>

              <div className="mt-4 rounded-lg border border-stone-200 bg-stone-50 p-4 text-xs leading-6 text-stone-800">
                <p className="text-stone-600">
                  Inquiry Type: <strong className="text-stone-900">{item.inquiryType}</strong> ·
                  Product: <strong className="text-stone-900">{item.productName || "N/A"}</strong> ·
                  Preferred Contact:{" "}
                  <strong className="text-stone-900">{item.contactMethod}</strong>
                </p>
                <p className="mt-2 text-sm text-stone-800">{item.message}</p>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={`mailto:${item.email}?subject=${encodeURIComponent("Re: Your UKS Interiors Enquiry")}`}
                  className="inline-flex items-center gap-2 rounded-md border border-stone-300 bg-white px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-stone-800 uppercase hover:bg-stone-100"
                >
                  <Mail className="size-3.5" /> REPLY DIRECTLY VIA EMAIL
                </a>
                <a
                  href={formatWhatsAppUrl(item.phone, item.fullName)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-emerald-300 bg-emerald-50 px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-emerald-800 uppercase hover:bg-emerald-100"
                >
                  <MessageCircle className="size-3.5" /> REPLY VIA WHATSAPP
                </a>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
