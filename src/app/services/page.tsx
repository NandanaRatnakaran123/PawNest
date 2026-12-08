import type { Metadata } from "next";
import { ServiceGrid } from "@/components/services/ServiceGrid";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { services } from "@/data/services";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <Container>
      <PageHeader title="Our services" intro="Pick the care your pet needs." />
      <ServiceGrid services={services} />
    </Container>
  );
}
