export function SectionTitle({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="reveal mb-10 text-center">
      <span aria-hidden="true" className="mb-3 inline-flex size-11 -rotate-12 items-center justify-center rounded-2xl bg-surface text-xl shadow-md">
        🐾
      </span>
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
      <span aria-hidden="true" className="mx-auto mt-3 block h-1.5 w-20 rounded-full bg-linear-to-r from-brand via-[#f6a623] to-teal" />
      {intro && <p className="mx-auto mt-3 max-w-xl text-muted">{intro}</p>}
    </div>
  );
}
