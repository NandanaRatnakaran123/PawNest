"use client";

import { useEffect, useRef, useState } from "react";

export function PetScene({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    // Three.js is large, so it is downloaded only where the scene is shown.
    import("./createCarouselScene")
      .then(({ createCarouselScene }) => {
        if (!cancelled) cleanup = createCarouselScene(container);
      })
      .catch((error) => {
        console.warn("3D scene unavailable", error);
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Dogs and cats of different breeds riding a carousel"
      className={`relative cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing ${className}`}
    >
      {failed && (
        <span className="absolute inset-0 flex items-center justify-center text-8xl" aria-hidden="true">
          🐶🐱
        </span>
      )}
    </div>
  );
}
