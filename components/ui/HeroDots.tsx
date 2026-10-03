"use client";

import { useEffect, useRef } from "react";

export function HeroDots() {
  const fieldRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const field = fieldRef.current;
    const section = field?.parentElement;
    if (!field || !section) return;
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const move = (event: PointerEvent) => {
      if (
        event.pointerType !== "mouse" ||
        !pointer.matches ||
        reducedMotion.matches
      )
        return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = section.getBoundingClientRect();
        field.style.setProperty(
          "--pointer-x",
          `${event.clientX - bounds.left}px`,
        );
        field.style.setProperty(
          "--pointer-y",
          `${event.clientY - bounds.top}px`,
        );
        field.dataset.active = "true";
      });
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      field.dataset.active = "false";
    };
    section.addEventListener("pointermove", move, { passive: true });
    section.addEventListener("pointerdown", move, { passive: true });
    section.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    pointer.addEventListener("change", leave);
    reducedMotion.addEventListener("change", leave);
    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerdown", move);
      section.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
      pointer.removeEventListener("change", leave);
      reducedMotion.removeEventListener("change", leave);
    };
  }, []);
  return (
    <div
      ref={fieldRef}
      className="hero-dots pointer-events-none absolute inset-0"
      aria-hidden="true"
    />
  );
}
