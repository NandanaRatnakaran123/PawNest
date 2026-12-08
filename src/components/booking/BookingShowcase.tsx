import { WalkScene } from "@/components/three/WalkScene";
import { steps } from "@/data/home";

const paws = Array.from({ length: 8 }, (_, index) => index);

/** The animated panel beside the booking form. */
export function BookingShowcase() {
  return (
    <aside className="card-3d relative overflow-hidden rounded-3xl border border-line bg-linear-to-br from-brand-soft via-surface to-sun-soft p-6">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-16 -top-16 size-56 rounded-full bg-brand/15 blur-3xl motion-safe:animate-float" />
        <div className="absolute -bottom-20 -left-16 size-64 rounded-full bg-teal/15 blur-3xl motion-safe:animate-float" />
      </div>

      <div className="relative">
        <h2 className="text-center text-xl font-extrabold">Off to PawNest we go!</h2>
        <WalkScene className="h-72 w-full sm:h-80" />
        <p className="mb-3 text-center text-sm text-muted motion-reduce:hidden">Tap to make the puppy jump</p>

        {/* Paw prints that appear one after another, as if walking across. */}
        <div aria-hidden="true" className="flex justify-between px-2">
          {paws.map((paw) => (
            <span
              key={paw}
              className={`text-xl motion-safe:animate-paw-step ${paw % 2 ? "translate-y-2" : ""}`}
              style={{ animationDelay: `${paw * 0.35}s` }}
            >
              <span className="inline-block rotate-90">🐾</span>
            </span>
          ))}
        </div>

        <ol className="mt-6 space-y-3">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="flex gap-4 rounded-2xl border border-line bg-surface/90 p-4 shadow-sm motion-safe:animate-rise"
              style={{ animationDelay: `${0.3 + index * 0.25}s` }}
            >
              <span aria-hidden="true" className="relative flex size-9 shrink-0 items-center justify-center">
                <span
                  className="absolute inset-0 rounded-full bg-teal/40 motion-safe:animate-ping-soft"
                  style={{ animationDelay: `${index * 0.8}s` }}
                />
                <span className="relative flex size-9 items-center justify-center rounded-full bg-teal font-extrabold text-white">
                  {index + 1}
                </span>
              </span>
              <div>
                <h3 className="font-bold">{step.title}</h3>
                <p className="text-sm text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </aside>
  );
}
