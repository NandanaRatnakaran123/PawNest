import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <Container>
      <PageHeader title="Contact us" intro="Questions about your pet's care? Send us a message." />
      <div className="grid gap-10 md:grid-cols-2">
        <ContactForm />
        <address className="space-y-2 not-italic">
          <p>{site.address}</p>
          <p>{site.phone}</p>
          <p>{site.email}</p>
          <p>{site.hours}</p>
        </address>
      </div>
    </Container>
  );
}
