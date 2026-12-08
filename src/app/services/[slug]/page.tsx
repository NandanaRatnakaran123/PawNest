import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PackageList } from "@/components/services/PackageList";
import { Icon3D } from "@/components/three/Icon3D";
import { BackButton } from "@/components/ui/BackButton";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { getService, services } from "@/data/services";
import { formatPrice } from "@/lib/format";

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  return service ? { title: service.name, description: service.summary } : {};
}

export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  // Reading the URL inside <Suspense> keeps navigation to this page instant.
  return (
    <Container>
      <BackButton fallback="/services" />
      <Suspense fallback={<p role="status" className="min-h-96 text-muted">Loading...</p>}>
        <ServiceDetails params={params} />
      </Suspense>
    </Container>
  );
}

async function ServiceDetails({ params }: Pick<PageProps<"/services/[slug]">, "params">) {
  const service = getService((await params).slug);
  if (!service) notFound();

  return (
    <>
      <div className={service.photo ? "grid items-start gap-10 lg:grid-cols-2" : ""}>
        <div>
          <Icon3D key={service.slug} model={service.model} fallback={service.icon} className="size-40" />
          <PageHeader title={service.name} intro={service.description} />
          <p className="text-lg font-semibold text-brand">
            From {formatPrice(service.priceFrom)} {service.unit}
          </p>
          <h2 className="mt-8 text-xl font-bold">What is included</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            {service.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <ButtonLink href={`/booking?service=${service.slug}`} className="mt-8">
            Book {service.name.toLowerCase()}
          </ButtonLink>
        </div>
        {service.photo && (
          <div className="card-3d overflow-hidden rounded-3xl border-4 border-surface lg:mt-20">
            <Image
              key={service.slug}
              src={service.photo.src}
              alt={service.photo.alt}
              width={1200}
              height={800}
              preload
              sizes="(min-width: 1024px) 34rem, 100vw"
              className="h-auto w-full motion-safe:animate-slow-zoom"
            />
          </div>
        )}
      </div>
      {service.packages && (
        <>
          <h2 className="mb-4 mt-12 text-xl font-bold">Packages</h2>
          <PackageList service={service} />
        </>
      )}
    </>
  );
}
