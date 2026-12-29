"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useT } from "@/components/providers";
import { Eyebrow } from "@/components/site/eyebrow";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* Palco fixo com GSAP + ScrollTrigger: a seção fica "pinada" e cada rolagem
   troca a etapa. A anterior sobe e desfoca, a próxima entra por baixo, o
   número gigante de fundo muda e a barra de progresso avança.
   Com movimento reduzido (ou antes do JS), vira uma lista comum. */
export function Process() {
  const t = useT();
  const section = useRef<HTMLElement>(null);
  const total = t.process.steps.length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const list = section.current;
        if (!list) return;
        list.dataset.stage = "true";

        const steps = gsap.utils.toArray<HTMLElement>(".process-step", list);
        const fills = gsap.utils.toArray<HTMLElement>(".process-seg-fill", list);
        gsap.set(steps.slice(1), { opacity: 0, yPercent: 12 });
        gsap.set(fills, { scaleX: 0 });
        gsap.set(fills[0], { scaleX: 1 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${window.innerHeight * 0.9 * steps.length}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
          },
        });

        // cada etapa: pausa nítida (1) -> sai por completo (0.4) -> a próxima entra (0.4)
        steps.forEach((step, i) => {
          if (i === 0) return;
          const prev = steps[i - 1];
          tl.to({}, { duration: 1 })
            .to(prev, { opacity: 0, yPercent: -12, duration: 0.4, ease: "power2.in" })
            .to(step, { opacity: 1, yPercent: 0, duration: 0.4, ease: "power2.out" })
            .to(fills[i], { scaleX: 1, duration: 0.8, ease: "none" }, "<-0.4");
        });
        tl.to({}, { duration: 1 });

        return () => {
          delete list.dataset.stage;
        };
      });
    },
    { scope: section, dependencies: [total] },
  );

  // trocar o idioma muda a altura da página acima: recalcula onde a seção trava
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [t]);

  return (
    <section
      ref={section}
      aria-labelledby="process-title"
      className="group/process bg-band-raised px-5 py-24 data-[stage=true]:flex data-[stage=true]:min-h-svh data-[stage=true]:flex-col data-[stage=true]:justify-center data-[stage=true]:pb-10 data-[stage=true]:pt-24 md:px-8 md:py-32"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-12 group-data-[stage=true]/process:gap-6 lg:grid-cols-12 lg:group-data-[stage=true]/process:gap-12">
        <div className="lg:col-span-4">
          <Eyebrow n="04">{t.process.eyebrow}</Eyebrow>
          <h2
            id="process-title"
            className="text-balance font-display text-3xl font-bold tracking-tight md:text-5xl"
          >
            {t.process.title}
          </h2>
        </div>

        <div className="lg:col-span-8">
          <ol className="grid gap-12 group-data-[stage=true]/process:min-h-[min(22rem,40svh)] group-data-[stage=true]/process:gap-0 md:group-data-[stage=true]/process:min-h-[min(26rem,calc(100svh-18rem))]">
            {t.process.steps.map((s, i) => (
              <li
                key={i} // estável entre idiomas: o GSAP anima estes elementos
                className="process-step relative will-change-transform group-data-[stage=true]/process:col-start-1 group-data-[stage=true]/process:row-start-1"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-6 right-0 select-none font-display text-[9rem] font-bold leading-none text-transparent opacity-0 [-webkit-text-stroke:2px_color-mix(in_srgb,var(--accent)_35%,transparent)] md:[-webkit-text-stroke:2px_color-mix(in_srgb,var(--accent)_60%,transparent)] group-data-[stage=true]/process:opacity-100 md:text-[14rem]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="relative mb-3 font-display text-sm font-bold text-accent">
                  {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </p>
                <h3 className="relative font-display text-5xl font-bold tracking-tight md:text-7xl">
                  {s.verb}
                </h3>
                <p className="relative mt-4 max-w-[44ch] leading-relaxed text-muted md:text-lg">
                  {s.text}
                </p>
              </li>
            ))}
          </ol>

          {/* progresso por segmentos, só no modo palco */}
          <div
            aria-hidden
            className="mt-6 hidden gap-2 group-data-[stage=true]/process:grid"
            style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}
          >
            {t.process.steps.map((_, i) => (
              <span key={i} className="relative block h-0.5 overflow-hidden rounded-full bg-line">
                <span className="process-seg-fill absolute inset-0 origin-left bg-accent" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
