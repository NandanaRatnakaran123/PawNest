import { ServiceCard } from "@/components/services/ServiceCard";
import type { Service } from "@/types";

export function ServiceGrid({ services }: { services: Service[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => (
        <li key={service.slug} className="reveal">
          <ServiceCard service={service} />
        </li>
      ))}
    </ul>
  );
}
