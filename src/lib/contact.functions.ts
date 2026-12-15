import { createServerFn } from "@tanstack/react-start";

import { contactSchema } from "./contact.schema";

/** Stores one contact-form enquiry in the local store and Supabase (when configured). */
export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((input) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const isBot = data.trap.length > 0;

    if (!isBot) {
      const { readStore, writeStore } = await import("./admin-store.server");
      const store = readStore();
      store.inquiries.unshift({
        id,
        kind: data.inquiryType === "Premium Kitchen Appliances" ? "product" : "design",
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        inquiryType: data.inquiryType,
        contactMethod: data.contactMethod,
        message: data.message,
        status: "New",
        createdAt: new Date().toISOString(),
      });
      writeStore(store);
    }

    if (process.env["SUPABASE_SERVICE_ROLE_KEY"]) {
      try {
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        await supabaseAdmin.from("contact_submissions").insert({
          id,
          full_name: data.fullName,
          email: data.email,
          phone: data.phone,
          inquiry_type: data.inquiryType,
          contact_method: data.contactMethod,
          message: data.message,
          flagged_as_bot: isBot,
        });
      } catch (err) {
        console.warn("Supabase contact insert skipped:", err);
      }
    }

    return { ok: true as const };
  });
