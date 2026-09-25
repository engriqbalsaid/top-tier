import { Award, Users, Building2, Zap, ShieldCheck, Wrench } from "lucide-react";
import { Container } from "@/components/ui/Container";

const items = [
  { icon: Award, label: "Professional Service" },
  { icon: Users, label: "Experienced Technicians" },
  { icon: Building2, label: "Dubai-Based Team" },
  { icon: Zap, label: "Fast Response" },
  { icon: ShieldCheck, label: "Residential & Commercial" },
  { icon: Wrench, label: "Quality Materials" },
];

export function TrustBar() {
  return (
    <section className="border-b border-ink-100 bg-white py-8">
      <Container>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
          {items.map((item) => (
            <li key={item.label} className="flex flex-col items-center gap-2 text-center sm:flex-row sm:text-left">
              <item.icon className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <span className="text-xs font-semibold text-ink-700 sm:text-sm">{item.label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
