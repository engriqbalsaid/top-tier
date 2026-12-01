import { services } from "@/lib/services-data";
import { getT } from "@/i18n/server";
import type { QuoteFormText } from "./QuoteForm";

// Translated labels for <QuoteForm /> (a client component, so strings come from the server).
export async function getQuoteFormText(): Promise<QuoteFormText> {
  const t = await getT();
  return {
    fullName: t("Full name"),
    namePlaceholder: t("e.g. Ahmed Khan"),
    phone: t("Phone number"),
    phonePlaceholder: "+971 5X XXX XXXX",
    service: t("Required service"),
    servicePlaceholder: t("Select a service"),
    notSure: t("Not sure / Multiple services"),
    details: t("Tell us what needs to be done"),
    detailsPlaceholder: t("Briefly describe the issue or work required"),
    submit: t("Request a Free Quote"),
    hint: t("Submitting opens WhatsApp with your details pre-filled, ready to send to our team."),
    sentTitle: t("Request sent"),
    sentBody: t("Thanks — we've opened WhatsApp with your details so you can send your request straight to our team."),
    another: t("Submit another request"),
    errorRequired: t("Please fill in your name, phone number, the service and a short description."),
    errorPhone: t("Please enter a valid phone number, for example +971 50 123 4567."),
    serviceLabels: Object.fromEntries([
      ...services.map((service) => [service.title, t(service.title)]),
      ["Not sure / Multiple services", t("Not sure / Multiple services")],
    ]),
  };
}
