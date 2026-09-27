import Image from "next/image";
import { ShieldCheck, Clock3, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { images } from "@/lib/images";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-950">
      <div className="absolute inset-0">
        <Image
          src={images.heroHome}
          alt="Residential tower in Dubai fitted with individual AC condenser units"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/75 via-ink-950/50 to-ink-950/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
      </div>

      <Container className="relative flex min-h-[600px] flex-col justify-center gap-8 py-20 sm:min-h-[640px] sm:py-24">
        <div className="flex max-w-2xl flex-col gap-6 animate-fade-up">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-white ring-1 ring-inset ring-white/20 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
            Dubai, United Arab Emirates
          </span>

          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-white text-balance sm:text-5xl lg:text-6xl">
            Reliable Technical Services for Homes &amp; Businesses in Dubai
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-ink-200 text-pretty">
            Professional maintenance, repair and renovation services for villas, apartments,
            offices and commercial properties — delivered by a team you can rely on.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" size="lg">
              Get a Free Quote
            </Button>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-ink-300">
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-red-500" aria-hidden="true" />
              Residential &amp; commercial
            </span>
            <span className="flex items-center gap-2">
              <Clock3 className="h-5 w-5 text-red-500" aria-hidden="true" />
              Fast response times
            </span>
            <span className="flex items-center gap-2">
              <Star className="h-5 w-5 text-red-500" aria-hidden="true" />
              Transparent quotations
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
