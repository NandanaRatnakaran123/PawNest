import { services } from "@/data/services";
import { shopCategories } from "@/data/shop";

/** Decorative scrolling strip; the same items are listed elsewhere on the site. */
export function Marquee() {
  const items = [...services, ...shopCategories].map(({ name }) => name);

  return (
    <div aria-hidden="true" className="overflow-hidden bg-brand py-3 text-white">
      <div className="flex w-max motion-safe:animate-marquee">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0">
            {items.map((item) => (
              <li key={item} className="flex items-center gap-12 whitespace-nowrap pl-12 font-semibold">
                {item}
                <span>🐾</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
