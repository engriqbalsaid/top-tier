import { AccordionClient } from "@/components/ui/AccordionClient";
import { renderRichText } from "@/lib/rich-text";
import type { FAQItem } from "@/types";

// Server wrapper: renders each answer's [[links]] here, then hands the open/close
// behaviour to the client component.
export function Accordion({ items }: { items: FAQItem[] }) {
  return <AccordionClient items={items.map((item) => ({ question: item.question, answer: renderRichText(item.answer) }))} />;
}
