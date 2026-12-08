import { Container } from "@/components/ui/Container";

export default function Loading() {
  return (
    <Container>
      <p role="status" className="text-muted">Loading...</p>
    </Container>
  );
}
