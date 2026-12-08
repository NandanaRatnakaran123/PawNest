"use client";

import type { PointerEvent, ReactNode } from "react";

/** Tilts its content in 3D towards the mouse. Styles are in globals.css. */
export function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const element = event.currentTarget;
    const box = element.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    element.style.setProperty("--rx", `${-y * 16}deg`);
    element.style.setProperty("--ry", `${x * 20}deg`);
  }

  function onPointerLeave(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.removeProperty("--rx");
    event.currentTarget.style.removeProperty("--ry");
  }

  return (
    <div className={`tilt ${className}`} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      {children}
    </div>
  );
}
