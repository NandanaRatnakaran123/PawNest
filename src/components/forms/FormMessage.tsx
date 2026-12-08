import type { FormState } from "@/types";

export function FormMessage({ state }: { state: FormState }) {
  return (
    <p role="status" className={state.status === "error" ? "text-red-700" : "text-brand"}>
      {state.message}
    </p>
  );
}
