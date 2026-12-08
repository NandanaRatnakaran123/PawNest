import { Tilt } from "@/components/motion/Tilt";
import { ButtonLink } from "@/components/ui/Button";
import { formatPrice } from "@/lib/format";
import type { Service } from "@/types";

export function PackageList({ service }: { service: Service }) {
  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {service.packages?.map((pack) => (
        <li key={pack.name} className="reveal">
          <Tilt className="flex h-full flex-col rounded-3xl card-3d border border-line bg-surface p-6">
            <h3 className="text-lg font-bold">{pack.name}</h3>
            <p className="pop-sm mt-2 text-2xl font-extrabold text-brand">{formatPrice(pack.price)}</p>
            <ul className="mt-4 flex-1 space-y-2 text-sm text-muted">
              {pack.includes.map((item) => (
                <li key={item}>🐾 {item}</li>
              ))}
            </ul>
            <ButtonLink href={`/booking?service=${service.slug}`} variant="secondary" className="mt-6">
              Book<span className="sr-only"> {pack.name}</span>
            </ButtonLink>
          </Tilt>
        </li>
      ))}
    </ul>
  );
}
