// Lower-cases a service name for use mid-sentence, keeping acronyms as they are:
// "AC Maintenance & Repair" -> "AC maintenance & repair", "CCTV Installation" -> "CCTV installation".
export function lowerKeepAcronyms(text: string): string {
  return text
    .split(" ")
    .map((word) => (/^[A-Z0-9]{2,}(?:[-/][A-Z0-9]+)*$/.test(word) ? word : word.toLowerCase()))
    .join(" ");
}

// Drops a trailing "Works" or "Services" so a template like "{service} Services We Provide"
// doesn't read "Handyman Services Services We Provide".
export function withoutServiceSuffix(title: string): string {
  return title.replace(/ (Works|Services)$/, "");
}
