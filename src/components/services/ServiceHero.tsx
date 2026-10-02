import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { IconBox } from "@/components/ui/IconBox";
import type { Service } from "@/types";

export function ServiceHero({ service }: { service: Service }) {
  return (
    <section className="relative overflow-hidden bg-ink-950">
      <Image
        src={service.heroImage}
        alt=""
        fill
        priority
        fetchPriority="high"
        aria-hidden="true"
        sizes="100vw"
        className="object-cover opacity-80"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950/80 via-ink-950/55 to-ink-950/20" />

      <Container className="relative flex flex-col gap-6 py-16 sm:py-20">
        <Breadcrumbs
          tone="dark"
          items={[{ label: "Services", href: "/services" }, { label: service.shortTitle }]}
        />
        <IconBox icon={service.icon} size="lg" tone="light" />
        <div className="flex flex-col gap-4">
          <h1 className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
            {service.title}
          </h1>
          <p className="max-w-xl text-lg text-ink-200">{service.tagline}</p>
          <p className="max-w-xl text-base leading-relaxed text-ink-300">{service.description}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="#quote" size="lg">
            Get a Free Quote
          </Button>
        </div>
      </Container>
    </section>
  );
}
