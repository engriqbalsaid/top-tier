import { Award, Users, Building2, Zap, ShieldCheck, Wrench } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { getT } from "@/i18n/server";
import { tx } from "@/i18n/translate";

const items = [
  { icon: Award, label: tx("Professional Service") },
  { icon: Users, label: tx("Experienced Technicians") },
  { icon: Building2, label: tx("Dubai-Based Team") },
  { icon: Zap, label: tx("Fast Response") },
  { icon: ShieldCheck, label: tx("Residential & Commercial") },
  { icon: Wrench, label: tx("Quality Materials") },
];

export async function TrustBar() {
  const t = await getT();
  return (
    <section className="border-b border-ink-100 bg-white py-8">
      <Container>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
          {items.map((item) => (
            <li key={item.label} className="flex flex-col items-center gap-2 text-center sm:flex-row sm:text-start">
              <item.icon className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <span className="text-xs font-semibold text-ink-700 sm:text-sm">{t(item.label)}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
