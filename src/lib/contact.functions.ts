import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { contactSchema } from "./contact.schema";

/** Stores one contact-form enquiry, then emails the project's owner about it. */
export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((input) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const isBot = data.trap.length > 0;
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id,
      full_name: data.fullName,
      email: data.email,
      phone: data.phone,
      inquiry_type: data.inquiryType,
      contact_method: data.contactMethod,
      message: data.message,
      flagged_as_bot: isBot,
    });
    if (error) {
      console.error("contact submission not stored:", error.message);
      return { ok: false as const };
    }
    if (isBot) return { ok: true as const }; // stored, not emailed

    const apiKey = process.env["LOVABLE_API_KEY"];
    await notifyOwner(
      {
        subject: "New enquiry from the UKS Interiors website",
        text: [
          `Name: ${data.fullName}`,
          `Email: ${data.email}`,
          `Phone: ${data.phone}`,
          `Inquiry type: ${data.inquiryType}`,
          `Preferred contact: ${data.contactMethod === "whatsapp" ? "WhatsApp" : "Email"}`,
          "",
          data.message,
        ].join("\n"),
        replyTo: data.email,
      },
      { apiKey, idempotencyKey: `contact-${id}` },
    );
    return { ok: true as const };
  });
