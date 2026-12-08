import Link from "next/link";
import { Tilt } from "@/components/motion/Tilt";
import { Icon3D } from "@/components/three/Icon3D";
import { formatPrice } from "@/lib/format";
import type { Service } from "@/types";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Tilt className="h-full">
      <Link
        href={`/services/${service.slug}`}
        className="group flex h-full flex-col card-3d rounded-3xl border border-line bg-surface p-5 transform-3d"
      >
        <span className="stage flex h-36 items-center justify-center rounded-2xl transform-3d">
          <Icon3D model={service.model} fallback={service.icon} className="size-36" />
        </span>
        <h3 className="pop-sm mt-5 text-lg font-bold group-hover:text-brand">{service.name}</h3>
        <p className="mt-2 flex-1 text-sm text-muted">{service.summary}</p>
        <p className="pop-sm mt-4 text-sm font-semibold text-brand">
          From {formatPrice(service.priceFrom)} {service.unit}
        </p>
      </Link>
    </Tilt>
  );
}
