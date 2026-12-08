"use client";

import { useEffect, useRef, useState } from "react";
import type { ModelName } from "@/types";

type Props = {
  model?: ModelName;
  /** Shown while loading, without a model, or where WebGL is unavailable. */
  fallback: string;
  className?: string;
  animated?: boolean;
};

export function Icon3D({ model, fallback, className = "size-24", animated = true }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !model) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    import("./iconRenderer")
      .then(({ addIcon }) => {
        if (cancelled) return;
        cleanup = addIcon(canvas, model, animated);
        setReady(true);
      })
      .catch((error) => console.warn("3D icon unavailable", error));

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [model, animated]);

  return (
    <span aria-hidden="true" className={`pop relative inline-flex shrink-0 items-center justify-center ${className}`}>
      {!ready && <span className="absolute text-4xl">{fallback}</span>}
      <canvas ref={ref} className="size-full drop-shadow-[0_10px_8px_rgb(43_33_27/0.25)]" />
    </span>
  );
}
