"use client";

import { FormEvent, useId, useState } from "react";
import { Send, CheckCircle2, User, Phone, Wrench, MessageSquareText } from "lucide-react";
import { Select } from "@/components/ui/Select";
import { siteConfig } from "@/lib/site-config";
import { useLocale } from "@/i18n/context";

const inputClasses =
  "w-full rounded-md border border-ink-200 bg-white ps-11 pe-4 h-12 text-base text-ink-900 placeholder:text-ink-500 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

const textareaClasses =
  "w-full rounded-md border border-ink-200 bg-white ps-11 pe-4 py-3 text-base text-ink-900 placeholder:text-ink-500 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

const iconClasses = "pointer-events-none absolute start-3.5 h-5 w-5 text-ink-400";

const labelClasses = "mb-1.5 block text-base font-bold text-ink-800";

// WebMCP attributes (not in React's types yet, so they are spread in).
const webMcpForm = {
  toolname: "fill_quote_form",
  tooldescription:
    "Fill in and send the quote request form for Top Tier Technical Services (Dubai property maintenance). Needs the visitor's name, phone number, the service and a description of the job.",
} as Record<string, string>;
const paramDescription = (description: string) => ({ toolparamdescription: description }) as Record<string, string>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export interface QuoteFormText {
  fullName: string;
  namePlaceholder: string;
  phone: string;
  phonePlaceholder: string;
  service: string;
  servicePlaceholder: string;
  notSure: string;
  details: string;
  detailsPlaceholder: string;
  submit: string;
  hint: string;
  sentTitle: string;
  sentBody: string;
  another: string;
  errorRequired: string;
  errorPhone: string;
  // Display names for each service title and the "not sure" option, keyed by the English value.
  serviceLabels: Record<string, string>;
}

export function QuoteForm({ text }: { text: QuoteFormText }) {
  const locale = useLocale();
  const formId = useId();
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<{ field: "required" | "phone"; message: string } | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") ?? "");
    const phone = String(data.get("phone") ?? "");
    const service = String(data.get("service") ?? "");
    const description = String(data.get("description") ?? "");

    // The form is noValidate, so check the fields here. Without this an empty
    // submit would still fire the lead event and open WhatsApp.
    if (!name.trim() || !phone.trim() || !service || !description.trim()) {
      setError({ field: "required", message: text.errorRequired });
      form.reportValidity();
      return;
    }
    // Same rule as the server: 7 to 15 digits, optional leading +, spaces, dashes and brackets.
    const digits = phone.replace(/\D/g, "");
    if (!/^\+?[\d\s()-]+$/.test(phone.trim()) || digits.length < 7 || digits.length > 15) {
      setError({ field: "phone", message: text.errorPhone });
      form.querySelector<HTMLInputElement>('input[name="phone"]')?.focus();
      return;
    }
    setError(null);

    fetch("/api/quote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone, service, description, website: String(data.get("website") ?? "") }),
    }).catch((error) => {
      console.error("Failed to submit quote request:", error);
    });

    const lines = [
      "New quote request from the website:",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service needed: ${service}`,
      `Details: ${description}`,
      ...(locale === "ar" ? ["Language: Arabic (submitted from the Arabic site)"] : []),
    ];

    window.open(siteConfig.whatsappHref(lines.join("\n")), "_blank", "noopener,noreferrer");

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "form_submit",
      form_name: "quote_form",
      service_name: service,
      page_path: window.location.pathname,
    });

    setSubmitted(true);
    form.reset();
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-ink-100 bg-white p-10 text-center shadow-card">
        <CheckCircle2 className="h-12 w-12 text-primary" aria-hidden="true" />
        <h3 className="text-xl font-bold text-ink-900">{text.sentTitle}</h3>
        <p className="max-w-sm text-sm text-ink-600">
          {text.sentBody}
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="text-sm font-semibold text-primary hover:underline"
        >
          {text.another}
        </button>
      </div>
    );
  }

  return (
    <form
      id="quote-form"
      // WebMCP declarative tool: lets in-browser AI agents fill in and send this form.
      {...webMcpForm}
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-2xl border border-ink-100 bg-white p-6 shadow-card sm:p-8"
      noValidate
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${formId}-name`} className={labelClasses}>
            {text.fullName} <span className="text-primary">*</span>
          </label>
          <div className="relative">
          <User className={`${iconClasses} top-3.5`} aria-hidden="true" />
          <input
            id={`${formId}-name`}
            name="name"
            {...paramDescription("Visitor's full name.")}
            type="text"
            required
            autoComplete="name"
            placeholder={text.namePlaceholder}
            className={inputClasses}
          />
          </div>
        </div>
        <div>
          <label htmlFor={`${formId}-phone`} className={labelClasses}>
            {text.phone} <span className="text-primary">*</span>
          </label>
          <div className="relative">
          <Phone className={`${iconClasses} top-3.5`} aria-hidden="true" />
          <input
            id={`${formId}-phone`}
            name="phone"
            {...paramDescription("Visitor's phone or WhatsApp number, ideally with country code.")}
            type="tel"
            required
            autoComplete="tel"
            aria-invalid={error?.field === "phone" ? true : undefined}
            aria-describedby={error ? `${formId}-error` : undefined}
            placeholder={text.phonePlaceholder}
            dir="ltr"
            className={`${inputClasses} ${locale === "ar" ? "text-end" : ""}`}
          />
          </div>
        </div>
      </div>

      <div>
        <label htmlFor={`${formId}-service`} className={labelClasses}>
          {text.service} <span className="text-primary">*</span>
        </label>
        <Select
          id={`${formId}-service`}
          name="service"
          placeholder={text.servicePlaceholder}
          labels={text.serviceLabels}
          options={Object.keys(text.serviceLabels)}
          className={inputClasses}
          icon={<Wrench className={`${iconClasses} top-3.5`} aria-hidden="true" />}
        />
      </div>

      <div>
        <label htmlFor={`${formId}-description`} className={labelClasses}>
          {text.details} <span className="text-primary">*</span>
        </label>
        <div className="relative">
        <MessageSquareText className={`${iconClasses} top-3.5`} aria-hidden="true" />
        <textarea
          id={`${formId}-description`}
          name="description"
            {...paramDescription("What needs doing, the property type and the area in Dubai.")}
          required
          rows={4}
          placeholder={text.detailsPlaceholder}
          className={`${textareaClasses} resize-none`}
        />
        </div>
      </div>

      {/* Honeypot: hidden from people and screen readers; bots tend to fill it in. */}
      <div aria-hidden="true" className="absolute -start-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {error && (
        <p id={`${formId}-error`} role="alert" className="text-sm font-semibold text-red-700">
          {error.message}
        </p>
      )}

      <button
        type="submit"
        className="mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 text-base font-semibold text-white transition-colors hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98]"
      >
        {text.submit}
        <Send className="h-4 w-4" aria-hidden="true" />
      </button>
      <p className="text-center text-xs text-ink-500">
        {text.hint}
      </p>
    </form>
  );
}
