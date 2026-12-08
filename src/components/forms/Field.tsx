import type { ComponentProps, ReactNode } from "react";

const control = "mt-1 w-full rounded-lg border border-line bg-surface px-3 py-2";

type Base = { label: string; name: string; error?: string };

function Wrapper({ label, name, error, children }: Base & { children: ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-1 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

const a11y = (name: string, error?: string) => ({
  id: name,
  name,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error ? `${name}-error` : undefined,
});

export function Input({ label, name, error, ...props }: Base & ComponentProps<"input">) {
  return (
    <Wrapper label={label} name={name} error={error}>
      <input className={control} {...a11y(name, error)} {...props} />
    </Wrapper>
  );
}

export function Select({ label, name, error, ...props }: Base & ComponentProps<"select">) {
  return (
    <Wrapper label={label} name={name} error={error}>
      <select className={control} {...a11y(name, error)} {...props} />
    </Wrapper>
  );
}

export function Textarea({ label, name, error, ...props }: Base & ComponentProps<"textarea">) {
  return (
    <Wrapper label={label} name={name} error={error}>
      <textarea className={control} rows={4} {...a11y(name, error)} {...props} />
    </Wrapper>
  );
}
