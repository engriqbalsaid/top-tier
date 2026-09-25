"use client";

import { FormEvent, useId, useState } from "react";
import { Send, CheckCircle2, Paperclip } from "lucide-react";
import { services } from "@/lib/services-data";
import { siteConfig } from "@/lib/site-config";

const propertyTypes = ["Villa", "Apartment", "Office", "Retail / Commercial", "Other"];

const inputClasses =
  "w-full rounded-lg border border-ink-300 bg-white px-3.5 h-10 text-sm text-ink-900 placeholder:text-ink-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

const textareaClasses =
  "w-full rounded-lg border border-ink-300 bg-white px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

const labelClasses = "mb-1.5 block text-sm font-semibold text-ink-800";

export function QuoteForm() {
  const formId = useId();
  const [submitted, setSubmitted] = useState(false);
  const [fileCount, setFileCount] = useState(0);
  const [contactMethod, setContactMethod] = useState<"whatsapp" | "phone">("whatsapp");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const lines = [
      "New quote request from the website:",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      data.get("email") ? `Email: ${data.get("email")}` : null,
      `Property type: ${data.get("propertyType")}`,
      `Location/area: ${data.get("location")}`,
      `Service needed: ${data.get("service")}`,
      data.get("preferredDate") ? `Preferred date: ${data.get("preferredDate")}` : null,
      `Details: ${data.get("description")}`,
      fileCount > 0 ? `(${fileCount} photo(s) selected — I'll attach them here)` : null,
      `Preferred contact: ${contactMethod === "whatsapp" ? "WhatsApp" : "Phone call"}`,
    ].filter(Boolean);

    if (contactMethod === "whatsapp") {
      window.open(siteConfig.whatsappHref(lines.join("\n")), "_blank", "noopener,noreferrer");
    } else {
      window.location.href = siteConfig.phoneHref;
    }

    setSubmitted(true);
    form.reset();
    setFileCount(0);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-ink-100 bg-white p-10 text-center shadow-card">
        <CheckCircle2 className="h-12 w-12 text-primary" aria-hidden="true" />
        <h3 className="text-xl font-bold text-ink-900">Request sent</h3>
        <p className="max-w-sm text-sm text-ink-600">
          Thanks — we&apos;ve opened {contactMethod === "whatsapp" ? "WhatsApp" : "your phone dialer"}{" "}
          with your details so you can send your request straight to our team.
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
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-2xl border border-ink-100 bg-white p-6 shadow-card sm:p-8"
      noValidate
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${formId}-name`} className={labelClasses}>
            Full name <span className="text-primary">*</span>
          </label>
          <input id={`${formId}-name`} name="name" type="text" required autoComplete="name" className={inputClasses} />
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

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${formId}-email`} className={labelClasses}>
            Email <span className="text-ink-400 font-normal">(optional)</span>
          </label>
          <input id={`${formId}-email`} name="email" type="email" autoComplete="email" className={inputClasses} />
        </div>
        <div>
          <label htmlFor={`${formId}-propertyType`} className={labelClasses}>
            Property type <span className="text-primary">*</span>
          </label>
          <select id={`${formId}-propertyType`} name="propertyType" required defaultValue="" className={inputClasses}>
            <option value="" disabled>
              Select property type
            </option>
            {propertyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${formId}-location`} className={labelClasses}>
            Location / area in Dubai <span className="text-primary">*</span>
          </label>
          <input
            id={`${formId}-location`}
            name="location"
            type="text"
            required
            placeholder="e.g. Dubai Marina, Arabian Ranches"
            className={inputClasses}
          />
        </div>
        <div>
          <label htmlFor={`${formId}-service`} className={labelClasses}>
            Required service <span className="text-primary">*</span>
          </label>
          <select id={`${formId}-service`} name="service" required defaultValue="" className={inputClasses}>
            <option value="" disabled>
              Select a service
            </option>
            {services.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="Not sure / Multiple services">Not sure / Multiple services</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`${formId}-preferredDate`} className={labelClasses}>
          Preferred date <span className="text-ink-400 font-normal">(optional)</span>
        </label>
        <input id={`${formId}-preferredDate`} name="preferredDate" type="date" className={`${inputClasses} sm:max-w-xs`} />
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

      <div>
        <label htmlFor={`${formId}-photos`} className={labelClasses}>
          Upload photos <span className="text-ink-400 font-normal">(optional)</span>
        </label>
        <label
          htmlFor={`${formId}-photos`}
          className="flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-dashed border-ink-300 px-3.5 text-sm text-ink-500 hover:border-primary hover:text-primary"
        >
          <Paperclip className="h-4 w-4" aria-hidden="true" />
          {fileCount > 0 ? `${fileCount} photo(s) selected` : "Add photos of the issue"}
        </label>
        <input
          id={`${formId}-photos`}
          name="photos"
          type="file"
          accept="image/*"
          multiple
          className="sr-only"
          onChange={(e) => setFileCount(e.target.files?.length ?? 0)}
        />
      </div>

      <fieldset>
        <legend className={labelClasses}>Preferred contact method</legend>
        <div className="flex gap-4">
          {(
            [
              { value: "whatsapp", label: "WhatsApp" },
              { value: "phone", label: "Phone call" },
            ] as const
          ).map((option) => (
            <label key={option.value} className="flex min-h-[44px] items-center gap-2 text-sm text-ink-700">
              <input
                type="radio"
                name="contactMethod"
                value={option.value}
                checked={contactMethod === option.value}
                onChange={() => setContactMethod(option.value)}
                className="h-4 w-4 accent-red-600"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <button
        type="submit"
        className="mt-2 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-base font-semibold text-white transition-colors hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98]"
      >
        Request a Free Quote
        <Send className="h-4 w-4" aria-hidden="true" />
      </button>
      <p className="text-center text-xs text-ink-400">
        Submitting opens {contactMethod === "whatsapp" ? "WhatsApp" : "your phone dialer"} with your
        details pre-filled, ready to send to our team.
      </p>
    </form>
  );
}
