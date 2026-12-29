"use client";

import { useEffect, useRef } from "react";

/* Fundo global do site: grade fina e um brilho que acompanha o cursor. O visual vem de .site-bg em globals.css.
   Sem mouse ou com prefers-reduced-motion, o brilho fica parado no alto, ao centro. */
export function SiteBackground() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    const move = (e: PointerEvent) => {
      el.style.setProperty("--mx", `${e.clientX}px`);
      el.style.setProperty("--my", `${e.clientY}px`);
    };

    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div ref={ref} className="site-bg" aria-hidden="true">
      <div className="site-grid" />
      <div className="site-glow" />
      <div className="site-grid site-grid-lit" />
    </div>
  );
}
