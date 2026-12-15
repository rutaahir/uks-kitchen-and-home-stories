import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact.schema";

const valid = {
  fullName: "Jane Smith",
  email: "jane@example.com",
  phone: "07544 381311",
  inquiryType: "Bespoke Kitchen Design",
  contactMethod: "email",
  message: "We would like a new kitchen for our home.",
  trap: "",
};

describe("contact form rules", () => {
  it("accepts a complete enquiry", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("requires name, email, phone, inquiry type and message", () => {
    for (const field of ["fullName", "email", "phone", "inquiryType", "message"] as const) {
      expect(contactSchema.safeParse({ ...valid, [field]: "" }).success).toBe(false);
    }
  });

  it("rejects an inquiry type that is not one of the listed options", () => {
    expect(contactSchema.safeParse({ ...valid, inquiryType: "Bathrooms" }).success).toBe(false);
  });
});
