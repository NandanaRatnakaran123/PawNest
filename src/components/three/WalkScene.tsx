"use client";

import { useEffect, useRef, useState } from "react";

export function WalkScene({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    import("./createWalkScene")
      .then(({ createWalkScene }) => {
        if (!cancelled) cleanup = createWalkScene(container);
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
      aria-label="A puppy trotting around a tiny green planet towards the PawNest house"
      className={`relative cursor-pointer overflow-hidden mask-b-from-80% ${className}`}
    >
      {failed && (
        <span className="absolute inset-0 flex items-center justify-center text-8xl" aria-hidden="true">
          🐕🏡
        </span>
      )}
    </div>
  );
}
