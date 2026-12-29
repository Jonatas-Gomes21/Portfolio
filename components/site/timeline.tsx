"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Eyebrow } from "@/components/site/eyebrow";
import { useT } from "@/components/providers";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const yearOf = (period: string) => period.match(/\d{4}/g)?.at(-1) ?? "";

/* Baralho de cards: cada item é um card "sticky" (CSS) que fica preso no topo enquanto o próximo desliza por cima.
   GSAP + ScrollTrigger (scrub) faz o card de baixo encolher, escurecer e inclinar levemente quando é coberto, e o
   ano gigante de cada card conta de 4 anos antes até o valor final ao entrar. Sem pin de seção (não corta nada).
   Com movimento reduzido, os cards continuam empilhando, só sem encolher nem contar. */
export function Timeline() {
  const t = useT();
  const list = useRef<HTMLOListElement>(null);
  const n = t.timeline.items.length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".timeline-card", list.current);

        cards.forEach((card, i) => {
          // ano que conta até o valor final
          const yearEl = card.querySelector<HTMLElement>(".timeline-year");
          const end = Number(yearEl?.dataset.year);
          if (yearEl && end) {
            const o = { v: end - 4 };
            yearEl.textContent = String(o.v);
            gsap.to(o, {
              v: end,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
                end: "top 40%",
                scrub: 0.6,
              },
              onUpdate: () => {
                yearEl.textContent = String(Math.round(o.v));
              },
            });
          }

          // o card de baixo encolhe ao ser coberto pelo próximo
          const next = cards[i + 1];
          if (next) {
            gsap.to(card, {
              scale: 0.93,
              rotate: i % 2 === 0 ? -1.2 : 1.2,
              filter: "brightness(0.55)",
              transformOrigin: "50% 0%",
              ease: "none",
              scrollTrigger: {
                trigger: next,
                start: "top 85%",
                end: "top 20%",
                scrub: 0.6,
              },
            });
          }
        });
      });
    },
    { scope: list, dependencies: [n] },
  );

  return (
    <section
      id="trajetoria"
      aria-labelledby="timeline-title"
      className="bg-band-sunken px-5 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-4xl">
        <Eyebrow n="05">{t.timeline.eyebrow}</Eyebrow>
        <h2
          id="timeline-title"
          className="mt-3 text-balance font-display text-3xl font-bold tracking-tight md:text-5xl"
        >
          {t.timeline.title}
        </h2>

        <ol ref={list} className="mt-16">
          {t.timeline.items.map((item, i) => (
            <li
              key={i}
              className="sticky mb-[18vh] last:mb-0"
              style={{ top: `calc(6.5rem + ${i} * 0.9rem)` }}
            >
              <div className="timeline-card grid gap-6 rounded-surface border border-line bg-raised p-6 shadow-2xl shadow-black/30 will-change-transform md:grid-cols-[minmax(0,15rem)_1fr] md:items-center md:gap-10 md:p-10">
                <p
                  aria-hidden="true"
                  data-year={yearOf(item.period)}
                  className="timeline-year select-none font-display text-6xl font-bold leading-none tracking-tight text-transparent [-webkit-text-stroke:1.5px_var(--accent)] md:text-8xl"
                >
                  {yearOf(item.period)}
                </p>
                <div>
                  <p className="font-mono text-sm text-muted">
                    {item.kind} · {item.period}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold tracking-tight md:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-lg">{item.place}</p>
                  <p className="mt-2 text-muted">{item.detail}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
