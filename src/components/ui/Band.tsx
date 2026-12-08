import { Container } from "@/components/ui/Container";
import { Wave } from "@/components/ui/Wave";

const tones = {
  teal: ["bg-teal-soft", "text-teal-soft"],
  sun: ["bg-sun-soft", "text-sun-soft"],
};

/** A full-width coloured section with wavy edges. */
export function Band({ tone, children }: { tone: keyof typeof tones; children: React.ReactNode }) {
  const [background, edge] = tones[tone];

  return (
    <section>
      <Wave className={`-mb-px ${edge}`} />
      <div className={`py-12 ${background}`}>
        <Container>{children}</Container>
      </div>
      <Wave flip className={`-mt-px ${edge}`} />
    </section>
  );
}
