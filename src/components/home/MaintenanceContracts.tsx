import Image from "next/image";
import { Check, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { images } from "@/lib/images";

const benefits = [
  "Scheduled preventive maintenance",
  "Faster response for contract holders",
  "Reduced unexpected repairs",
  "Dedicated point of contact",
  "Multiple technical services under one provider",
];

export function MaintenanceContracts() {
  return (
    <section className="py-20 sm:py-24">
      <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative order-2 aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-card-hover lg:order-1">
          <Image
            src={images.maintenanceContracts}
            alt="Modern Dubai apartment interior maintained under a Top Tier maintenance contract"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="order-1 flex flex-col gap-5 lg:order-2">
          <Badge>Maintenance Contracts</Badge>
          <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            Keep Your Property Running Smoothly
          </h2>
          <p className="text-base leading-relaxed text-ink-600 sm:text-lg">
            Top Tier supports villas, apartments, offices, commercial properties, property
            managers, landlords and real estate companies with ongoing technical maintenance —
            so small issues get resolved before they become costly problems.
          </p>
          <ul className="flex flex-col gap-3">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3 text-sm text-ink-700 sm:text-base">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                {benefit}
              </li>
            ))}
          </ul>
          <div>
            <Button href="/maintenance-contracts" icon={ArrowRight}>
              Request a Maintenance Contract
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
