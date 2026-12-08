import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";

export default function NotFound() {
  return (
    <Container>
      <PageHeader title="Page not found" intro="This page seems to have wandered off." />
      <ButtonLink href="/">Back home</ButtonLink>
    </Container>
  );
}
