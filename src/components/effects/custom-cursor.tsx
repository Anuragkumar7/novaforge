"use client";

import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";

export function CustomCursor() {
  const isFinePointer = useMediaQuery("(pointer: fine)");
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const enabled = isFinePointer && !reduceMotion;

  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.documentElement.classList.add("custom-cursor-active");

    const mouse = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    let hovering = false;
    let visible = false;
    let raf = 0;

    const setHoverState = (next: boolean) => {
      if (hovering === next) return;
      hovering = next;
      const size = hovering ? 52 : 12;
      const ringSize = hovering ? 64 : 32;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      ring.style.width = `${ringSize}px`;
      ring.style.height = `${ringSize}px`;
      ring.style.opacity = hovering ? "0.7" : "0.45";
    };

    const paint = () => {
      // Dot tracks instantly for a crisp feel.
      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`;

      // Tiny lerp on the ring only — snappy, not floaty.
      ringPos.x += (mouse.x - ringPos.x) * 0.45;
      ringPos.y += (mouse.y - ringPos.y) * 0.45;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%)`;

      const stillMoving =
        Math.abs(mouse.x - ringPos.x) > 0.15 || Math.abs(mouse.y - ringPos.y) > 0.15;

      raf = stillMoving ? requestAnimationFrame(paint) : 0;
    };

    const requestPaint = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      if (!visible) {
        visible = true;
        ringPos.x = mouse.x;
        ringPos.y = mouse.y;
        dot.style.opacity = "1";
        ring.style.opacity = "0.45";
      }

      requestPaint();
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest("a, button, input, textarea, select, [data-cursor='hover']"),
      );
      setHoverState(interactive);
    };

    const onLeave = () => {
      visible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] size-3 rounded-full bg-white mix-blend-difference will-change-transform"
        style={{
          opacity: 0,
          transform: "translate3d(-100px, -100px, 0) translate(-50%, -50%)",
          transition: "width 100ms ease-out, height 100ms ease-out, opacity 100ms ease-out",
        }}
      />
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[99] size-8 rounded-full border border-violet-400/60 will-change-transform"
        style={{
          opacity: 0,
          transform: "translate3d(-100px, -100px, 0) translate(-50%, -50%)",
          transition: "width 100ms ease-out, height 100ms ease-out, opacity 100ms ease-out",
        }}
      />
    </>
  );
}
