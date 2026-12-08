import type { Metadata } from "next";
import { ShopBrowser } from "@/components/shop/ShopBrowser";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Pet shop" };

export default function ShopPage() {
  return (
    <Container>
      <PageHeader animated={false} title="Pet shop" intro="Food and accessories at our store. Ask us what is in stock." />
      <ShopBrowser />
      <div className="mt-10 text-center">
        <ButtonLink href="/contact">Ask about a product</ButtonLink>
      </div>
    </Container>
  );
}
