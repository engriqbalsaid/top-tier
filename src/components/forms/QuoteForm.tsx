"use client";

import { FormEvent, useId, useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { Select } from "@/components/ui/Select";
import { services } from "@/lib/services-data";
import { siteConfig } from "@/lib/site-config";

const inputClasses =
  "w-full rounded-md border border-ink-200 bg-white px-4 h-12 text-base text-ink-900 placeholder:text-ink-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

const textareaClasses =
  "w-full rounded-md border border-ink-200 bg-white px-4 py-3 text-base text-ink-900 placeholder:text-ink-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

const labelClasses = "mb-1.5 block text-base font-bold text-ink-800";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function QuoteForm() {
  const formId = useId();
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") ?? "");
    const phone = String(data.get("phone") ?? "");
    const service = String(data.get("service") ?? "");
    const description = String(data.get("description") ?? "");

    // The form is noValidate, so check the required fields here. Without this
    // an empty submit would still fire the lead event and open WhatsApp.
    if (!name.trim() || !phone.trim() || !service || !description.trim()) {
      form.reportValidity();
      return;
    }

    fetch("/api/quote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone, service, description }),
    }).catch((error) => {
      console.error("Failed to submit quote request:", error);
    });

    const lines = [
      "New quote request from the website:",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service needed: ${service}`,
      `Details: ${description}`,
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
        <h3 className="text-xl font-bold text-ink-900">Request sent</h3>
        <p className="max-w-sm text-sm text-ink-600">
          Thanks — we&apos;ve opened WhatsApp with your details so you can send your request
          straight to our team.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="text-sm font-semibold text-primary hover:underline"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form
      id="quote-form"
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-2xl border border-ink-100 bg-white p-6 shadow-card sm:p-8"
      noValidate
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${formId}-name`} className={labelClasses}>
            Full name <span className="text-primary">*</span>
          </label>
          <input
            id={`${formId}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="e.g. Ahmed Khan"
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor={`${formId}-phone`} className={labelClasses}>
            Phone number <span className="text-primary">*</span>
          </label>
          <input
            id={`${formId}-phone`}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+971 5X XXX XXXX"
            className={inputClasses}
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${formId}-service`} className={labelClasses}>
          Required service <span className="text-primary">*</span>
        </label>
        <Select
          id={`${formId}-service`}
          name="service"
          placeholder="Select a service"
          options={[...services.map((service) => service.title), "Not sure / Multiple services"]}
          className={inputClasses}
        />
      </div>

      <div>
        <label htmlFor={`${formId}-description`} className={labelClasses}>
          Tell us what needs to be done <span className="text-primary">*</span>
        </label>
        <textarea
          id={`${formId}-description`}
          name="description"
          required
          rows={4}
          placeholder="Briefly describe the issue or work required"
          className={`${textareaClasses} resize-none`}
        />
      </div>

      <button
        type="submit"
        className="mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 text-base font-semibold text-white transition-colors hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98]"
      >
        Request a Free Quote
        <Send className="h-4 w-4" aria-hidden="true" />
      </button>
      <p className="text-center text-xs text-ink-400">
        Submitting opens WhatsApp with your details pre-filled, ready to send to our team.
      </p>
    </form>
  );
}
