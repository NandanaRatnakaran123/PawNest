import Link from "next/link";
import { PetScene } from "@/components/three/PetScene";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { services } from "@/data/services";
import { site } from "@/data/site";

export function Hero() {
  const words = site.tagline.split(" ");
  const highlight = words.splice(-2).join(" ");
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-brand-soft via-background to-sun-soft">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-24 size-80 rounded-full bg-brand/15 blur-3xl motion-safe:animate-float" />
        <div className="absolute -bottom-32 right-0 size-96 rounded-full bg-teal/15 blur-3xl motion-safe:animate-float" />
      </div>

      <Container className="relative grid items-center gap-6 py-12 lg:grid-cols-2 lg:py-16">
        <div className="text-center lg:text-left">
          <p className="inline-block rounded-full bg-surface px-4 py-1 text-sm font-semibold text-brand shadow-sm motion-safe:animate-rise">
            Pet care and accessories
          </p>
          <h1 className="text-3d mt-5 text-4xl font-extrabold tracking-tight motion-safe:animate-rise [animation-delay:0.1s] sm:text-6xl">
            {words.join(" ")}{" "}
            <span className="relative inline-block text-brand">
              {highlight}
              <svg aria-hidden="true" viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full text-[#f6a623]">
                <path d="M3 9C50 2 140 2 197 7" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted motion-safe:animate-rise [animation-delay:0.2s] lg:mx-0">
            {site.description}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 motion-safe:animate-rise [animation-delay:0.3s] lg:justify-start">
            <ButtonLink href="/booking">Book a visit</ButtonLink>
            <ButtonLink href="/services" variant="secondary">See services</ButtonLink>
          </div>
          <ul aria-label="Our services" className="mt-8 flex flex-wrap justify-center gap-2 motion-safe:animate-rise [animation-delay:0.4s] lg:justify-start">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className="inline-block rounded-full border border-line bg-surface/80 px-3 py-1.5 text-sm font-semibold shadow-sm transition hover:border-brand hover:text-brand motion-safe:hover:-translate-y-0.5">
                  <span aria-hidden="true">{service.icon} </span>
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0">
          <PetScene className="h-80 w-full sm:h-[28rem]" />
          <p className="text-center text-sm text-muted motion-reduce:hidden">Drag to spin the carousel, tap to make them hop</p>
        </div>
      </Container>
    </section>
  );
}
