"use client";

import { useMousePosition } from "@/hooks/use-mouse-position";

export function Spotlight() {
  useMousePosition();
  return (
    <div
      aria-hidden
      className="spotlight pointer-events-none fixed inset-0 z-[1] transition-opacity duration-300"
    />
  );
}
