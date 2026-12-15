import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { FadeUp, RevealHeading } from "@/components/site/motion";
import { container } from "@/components/site/Sections";
import { submitContact } from "@/lib/contact.functions";
import { CONTACT_METHODS, contactSchema, INQUIRY_TYPES } from "@/lib/contact.schema";
import { contact } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — UKS Interiors" },
      {
        name: "description",
        content:
          "Visit the UKS Interiors showroom at 32 Victoria Road, Ruislip, call 01895 347277 or send us a message about your project.",
      },
      { property: "og:title", content: "Contact Us — UKS Interiors" },
      {
        property: "og:description",
        content: "Let's create something extraordinary. Get in touch with the UKS Interiors team.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const EMPTY = {
  fullName: "",
  email: "",
  phone: "",
  inquiryType: "",
  contactMethod: "email",
  message: "",
  trap: "",
};

const fieldClass =
  "mt-2 w-full border border-input bg-card px-4 py-3 text-sm font-normal transition-colors duration-300 outline-hidden placeholder:text-muted-foreground/60 focus:border-gold";
const labelClass = "eyebrow text-[0.62rem]";

function ContactPage() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const send = useServerFn(submitContact);

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => {
      if (result.ok) {
        setSent(true);
        setForm(EMPTY);
        toast.success("Thank you — your message has been sent.");
      } else {
        toast.error("We couldn't send your message. Please try again or call us.");
      }
    },
    onError: () => toast.error("We couldn't send your message. Please try again or call us."),
  });

  const set = (key: keyof typeof EMPTY) => (value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      const { [key]: _removed, ...rest } = prev;
      return rest;
    });
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "");
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  };

  const error = (key: string) =>
    errors[key] ? (
      <p id={`${key}-error`} className="mt-1.5 text-xs font-normal text-destructive">
        {errors[key]}
      </p>
    ) : null;

  return (
    <section className="pt-40 pb-24 lg:pt-48 lg:pb-32">
      <div className={`${container} grid gap-16 lg:grid-cols-[1fr_1.15fr] lg:gap-24`}>
        <div>
          <p className="eyebrow hero-fade text-muted-foreground">Get in Touch</p>
          <RevealHeading
            as="h1"
            parts={[{ text: "Let's Create Something" }, { text: "Extraordinary.", accent: true }]}
            className="mt-5 text-5xl leading-[1.05] md:text-6xl"
          />
          <FadeUp delay={0.15}>
            <p className="mt-7 max-w-md text-[0.95rem] leading-7 text-muted-foreground">
              Whether you have a project in mind or simply want to explore our collections, our team
              is here to guide you every step of the way.
            </p>
          </FadeUp>

          <dl className="mt-12 space-y-8">
            <FadeUp delay={0.2} className="border-t border-border pt-6">
              <dt className={labelClass}>Showroom</dt>
              <dd className="mt-3 text-sm leading-7">
                <address className="not-italic">
                  {contact.street}
                  <br />
                  {contact.town}
                </address>
                <a
                  href={contact.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline mt-2 inline-block text-xs font-medium text-gold-dark"
                >
                  View on Google Maps →
                </a>
              </dd>
            </FadeUp>
            <FadeUp delay={0.25} className="border-t border-border pt-6">
              <dt className={labelClass}>Call & Write</dt>
              <dd className="mt-3 flex flex-col items-start gap-1 text-sm leading-7">
                {contact.phones.map((phone) => (
                  <a key={phone.href} href={phone.href} className="link-underline">
                    {phone.label}
                  </a>
                ))}
                <a href={`mailto:${contact.email}`} className="link-underline">
                  {contact.email}
                </a>
              </dd>
            </FadeUp>
            <FadeUp delay={0.3} className="border-t border-border pt-6">
              <dt className={labelClass}>Showroom Hours</dt>
              <dd className="mt-3 text-sm leading-7">
                {contact.hours.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </dd>
            </FadeUp>
            <FadeUp delay={0.35} className="border-t border-border pt-6">
              <dt className={labelClass}>Follow Our Work</dt>
              <dd className="mt-3 flex gap-6 text-sm">
                {contact.social.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline"
                  >
                    {item.label}
                  </a>
                ))}
              </dd>
            </FadeUp>
          </dl>
        </div>

        <FadeUp delay={0.2} className="border border-border bg-cream p-7 md:p-12">
          <p className="eyebrow text-muted-foreground">Send a Message</p>
          <h2 className="mt-4 text-4xl md:text-5xl">
            Start Your <span className="text-gold italic">Project.</span>
          </h2>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            Fill in the details below and we'll get back to you within 24 hours.
          </p>

          {sent ? (
            <div role="status" className="mt-10 border border-gold bg-card p-8">
              <h3 className="text-3xl">Thank you.</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Your message has been received. A member of our team will be in touch.
              </p>
              <button type="button" className="btn-uks mt-7" onClick={() => setSent(false)}>
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="fullName" className={labelClass}>
                  Full Name *
                </label>
                <input
                  id="fullName"
                  autoComplete="name"
                  value={form.fullName}
                  onChange={(e) => set("fullName")(e.target.value)}
                  aria-invalid={Boolean(errors["fullName"])}
                  className={fieldClass}
                />
                {error("fullName")}
              </div>
              <div>
                <label htmlFor="email" className={labelClass}>
                  Email Address *
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => set("email")(e.target.value)}
                  aria-invalid={Boolean(errors["email"])}
                  className={fieldClass}
                />
                {error("email")}
              </div>
              <div>
                <label htmlFor="phone" className={labelClass}>
                  Phone Number *
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => set("phone")(e.target.value)}
                  aria-invalid={Boolean(errors["phone"])}
                  className={fieldClass}
                />
                {error("phone")}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="inquiryType" className={labelClass}>
                  Inquiry Type *
                </label>
                <select
                  id="inquiryType"
                  value={form.inquiryType}
                  onChange={(e) => set("inquiryType")(e.target.value)}
                  aria-invalid={Boolean(errors["inquiryType"])}
                  className={fieldClass}
                >
                  <option value="">Select Inquiry Type</option>
                  {INQUIRY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {error("inquiryType")}
              </div>
              <fieldset className="sm:col-span-2">
                <legend className={labelClass}>Preferred Contact Method</legend>
                <div className="mt-3 flex gap-8 text-sm font-normal">
                  {CONTACT_METHODS.map((method) => (
                    <label key={method} className="inline-flex cursor-pointer items-center gap-2.5">
                      <input
                        type="radio"
                        name="contactMethod"
                        value={method}
                        checked={form.contactMethod === method}
                        onChange={() => set("contactMethod")(method)}
                        className="size-4 accent-gold-dark"
                      />
                      {method === "email" ? "Email" : "WhatsApp"}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="sm:col-span-2">
                <div className="flex items-baseline justify-between">
                  <label htmlFor="message" className={labelClass}>
                    Tell Us About Your Project *
                  </label>
                  <span className="text-xs text-muted-foreground">
                    {form.message.length} characters
                  </span>
                </div>
                <textarea
                  id="message"
                  rows={6}
                  maxLength={4000}
                  value={form.message}
                  onChange={(e) => set("message")(e.target.value)}
                  aria-invalid={Boolean(errors["message"])}
                  className={fieldClass}
                />
                {error("message")}
              </div>
              {/* Hidden from people; bots that fill it are stored but never emailed. */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="company-website">Keep this field empty</label>
                <input
                  id="company-website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.trap}
                  onChange={(e) => set("trap")(e.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={mutation.isPending}
                  className="btn-uks btn-uks-solid w-full sm:w-auto"
                >
                  {mutation.isPending ? "Sending…" : "Send Inquiry"}{" "}
                  <span className="arrow">→</span>
                </button>
              </div>
            </form>
          )}
        </FadeUp>
      </div>
    </section>
  );
}
