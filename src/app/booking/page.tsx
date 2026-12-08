import type { Metadata } from "next";
import { io } from "next/cache";
import { Suspense } from "react";
import { BookingShowcase } from "@/components/booking/BookingShowcase";
import { BookingForm } from "@/components/forms/BookingForm";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { getService, services } from "@/data/services";
import { today } from "@/lib/format";

export const metadata: Metadata = { title: "Book a visit" };

export default function BookingPage({ searchParams }: PageProps<"/booking">) {
  return (
    <Container>
      <PageHeader title="Book a visit" intro="Tell us about your pet and when you would like to come." />
      <div className="grid items-start gap-10 lg:grid-cols-2">
        <Suspense fallback={<p className="text-muted">Loading form...</p>}>
          <BookingFormLoader searchParams={searchParams} />
        </Suspense>
        <BookingShowcase />
      </div>
    </Container>
  );
}

async function BookingFormLoader({ searchParams }: Pick<PageProps<"/booking">, "searchParams">) {
  const { service } = await searchParams;
  const selected = typeof service === "string" ? getService(service)?.slug : undefined;
  await io(); // "today" must be read per request, not at build time

  return (
    <BookingForm
      key={selected}
      services={services.map(({ slug, name }) => ({ slug, name }))}
      defaultService={selected}
      minDate={today()}
    />
  );
}
