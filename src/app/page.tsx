import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { Tilt } from "@/components/motion/Tilt";
import { PackageList } from "@/components/services/PackageList";
import { ServiceGrid } from "@/components/services/ServiceGrid";
import { Diorama } from "@/components/three/Diorama";
import { Band } from "@/components/ui/Band";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { faqs, lifeStages, steps } from "@/data/home";
import { getService, services } from "@/data/services";

export default function HomePage() {
  const grooming = getService("grooming");

  return (
    <div className="-mt-12">
      <Hero />
      <Marquee />

      <Container className="py-16">
        <section>
          <SectionTitle title="Care for every day" intro="From a quick bath to a week-long stay." />
          <ServiceGrid services={services} />
        </section>
      </Container>

      <Band tone="teal">
        <SectionTitle title="Made for their life stage" />
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {lifeStages.map((stage) => (
            <li key={stage.name} className="reveal">
              <Link href={`/services/${stage.service}`} className="group block h-full rounded-3xl p-4 text-center hover:bg-surface hover:shadow-md">
                <span className="card-3d block overflow-hidden rounded-2xl border-4 border-surface">
                  <Diorama scene={stage.scene} fallback={stage.icon} />
                </span>
                <h3 className="mt-5 font-bold">{stage.name}</h3>
                <p className="mt-1 text-sm text-muted">{stage.text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Band>

      <Container className="py-16">
        {grooming?.packages && (
          <section>
            <SectionTitle title="Grooming packages" intro="Pick the level of pampering your pet needs." />
            <PackageList service={grooming} />
          </section>
        )}
      </Container>

      <Band tone="sun">
        <SectionTitle title="How booking works" />
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="reveal">
              <Tilt className="card-3d h-full rounded-3xl bg-surface p-6">
                <span aria-hidden="true" className="pop flex size-12 items-center justify-center rounded-full bg-teal text-xl font-extrabold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.text}</p>
              </Tilt>
            </li>
          ))}
        </ol>
      </Band>

      <Container className="space-y-20 pt-16">
        <section className="mx-auto max-w-3xl">
          <SectionTitle title="Common questions" />
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-2xl border border-line bg-surface p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {faq.question}
                  <span aria-hidden="true" className="text-xl text-brand transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-muted motion-safe:animate-rise">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="reveal relative overflow-hidden rounded-[2.5rem] bg-linear-to-br from-brand to-brand-dark px-6 py-14 text-center text-white">
          <span aria-hidden="true" className="absolute left-8 top-6 text-5xl opacity-30 motion-safe:animate-float">🐾</span>
          <span aria-hidden="true" className="absolute bottom-6 right-8 hidden text-5xl opacity-30 motion-safe:animate-float sm:block">🦴</span>
          <h2 className="text-3xl font-extrabold">Ready to visit the nest?</h2>
          <p className="mx-auto mt-2 max-w-md">Send a booking request, or ask us about food and accessories.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/booking" variant="light">Book a visit</ButtonLink>
            <ButtonLink href="/shop" variant="light">Browse accessories</ButtonLink>
          </div>
        </section>
      </Container>
    </div>
  );
}
