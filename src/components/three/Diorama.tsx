"use client";

import { useEffect, useRef, useState } from "react";
import type { SceneName } from "@/types";

type Props = {
  scene: SceneName;
  /** What the scene shows, for screen readers. Leave empty if nearby text says it. */
  label?: string;
  /** Shown while loading or where WebGL is unavailable. */
  fallback: string;
  className?: string;
};

export function Diorama({ scene, label, fallback, className = "" }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    import("./dioramaRenderer")
      .then(({ addDiorama }) => {
        if (cancelled) return;
        cleanup = addDiorama(canvas, scene);
        setReady(true);
      })
      .catch((error) => console.warn("3D scene unavailable", error));

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [scene]);

  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`relative block aspect-4/3 w-full overflow-hidden bg-linear-to-b from-teal-soft via-surface to-sun-soft ${className}`}
    >
      {!ready && <span className="absolute inset-0 flex items-center justify-center text-5xl">{fallback}</span>}
      <canvas ref={ref} className="absolute inset-0 size-full" />
    </span>
  );
}
