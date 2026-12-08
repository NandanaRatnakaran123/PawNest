import Link from "next/link";
import type { ComponentProps } from "react";

const variants = {
  primary: "bg-brand text-white shadow-[0_5px_0_#6f2c08] hover:bg-brand-dark",
  secondary: "border border-brand bg-surface text-brand shadow-[0_5px_0_var(--color-brand)] hover:bg-brand-soft",
  light: "bg-white text-brand shadow-[0_5px_0_#e8c4a8] hover:bg-brand-soft",
};

const base =
  "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition duration-150 motion-safe:hover:-translate-y-0.5 active:translate-y-1 active:shadow-none disabled:opacity-60";

type Variant = { variant?: keyof typeof variants };

export function Button({ variant = "primary", className = "", ...props }: ComponentProps<"button"> & Variant) {
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />;
}

export function ButtonLink({ variant = "primary", className = "", ...props }: ComponentProps<typeof Link> & Variant) {
  return <Link className={`${base} ${variants[variant]} ${className}`} {...props} />;
}
