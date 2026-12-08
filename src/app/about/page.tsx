import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "About" };

const values = [
  { title: "Gentle handling", text: "Every pet gets time to settle in at their own pace." },
  { title: "Clean spaces", text: "Play and rest areas are cleaned throughout the day." },
  { title: "Clear updates", text: "You hear from us about how your pet is doing." },
];

export default function AboutPage() {
  return (
    <Container>
      <PageHeader title={`About ${site.name}`} intro="We look after pets the way we look after our own." />
      <ul className="grid gap-6 sm:grid-cols-3">
        {values.map((value) => (
          <li key={value.title} className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="font-semibold">{value.title}</h2>
            <p className="mt-2 text-sm text-muted">{value.text}</p>
          </li>
        ))}
      </ul>
    </Container>
  );
}
