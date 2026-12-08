export function PageHeader({ title, intro, animated = true }: { title: string; intro: string; animated?: boolean }) {
  return (
    <header className={`mb-10 ${animated ? "motion-safe:animate-rise" : ""}`}>
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
      <span aria-hidden="true" className="mt-3 block h-1.5 w-20 rounded-full bg-linear-to-r from-brand via-[#f6a623] to-teal" />
      <p className="mt-4 max-w-2xl text-lg text-muted">{intro}</p>
    </header>
  );
}
