import { z } from "zod";

export const INQUIRY_TYPES = [
  "Bespoke Kitchen Design",
  "Bespoke Wardrobes Design",
  "Kitchen & Wardrobes Design",
  "Premium Kitchen Appliances",
  "General / Support Inquiry",
] as const;

export const CONTACT_METHODS = ["email", "whatsapp"] as const;

/** Shape of one enquiry from the contact form; `trap` is a hidden field people leave empty. */
export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(200),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter your phone number")
    .max(30)
    .regex(/^[0-9+()\-\s]+$/, "Please enter a valid phone number"),
  inquiryType: z.enum(INQUIRY_TYPES, { message: "Please choose an inquiry type" }),
  contactMethod: z.enum(CONTACT_METHODS),
  message: z.string().trim().min(10, "Please tell us a little more about your project").max(4000),
  trap: z.string().max(500),
});

export type ContactInput = z.infer<typeof contactSchema>;
