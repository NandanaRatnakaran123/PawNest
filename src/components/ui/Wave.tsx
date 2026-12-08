/** Decorative curved edge between two coloured bands. Set its colour with `text-*`. */
export function Wave({ flip = false, className = "" }: { flip?: boolean; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      className={`block h-6 w-full fill-current sm:h-10 ${flip ? "rotate-180" : ""} ${className}`}
    >
      <path d="M0 60V30C180 0 360 0 540 22s360 38 540 22 270-40 360-32v48Z" />
    </svg>
  );
}
