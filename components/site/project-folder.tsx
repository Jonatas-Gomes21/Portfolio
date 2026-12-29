"use client";

import { ArrowLeft, ArrowRight, X } from "@phosphor-icons/react";
import { useLayoutEffect, useRef, useState } from "react";
import { useAsset } from "@/components/assets";
import { useT } from "@/components/providers";
import { cn } from "@/lib/utils";
import type { Project, Slide } from "@/lib/content";

/* Uma tela do projeto; se o arquivo não existir em /public, vira um espaço marcado. */
function Screen({ slide, missing }: { slide: Slide; missing: string }) {
  const exists = useAsset(`projects/${slide.file}`);

  if (!exists) {
    return (
      <span className="grid size-full place-items-center bg-sunken p-4 text-center font-mono text-xs text-muted">
        {missing}: {slide.file}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/projects/${slide.file}`}
      alt={slide.alt}
      width="1365"
      height="679"
      loading="lazy"
      className="size-full origin-left scale-[1.013] object-cover object-top" // corta a barra de rolagem que veio nos prints
    />
  );
}

/* Recorte de pasta: aba à esquerda, descida suave e cantos arredondados (em px para não distorcer ao mudar de tamanho). */
const FOLDER_SHAPE =
  "polygon(0 14px, 4px 4px, 14px 0, 40% 0, calc(40% + 10px) 3px, calc(40% + 30px) 23px, calc(40% + 40px) 26px, calc(100% - 14px) 26px, calc(100% - 4px) 30px, 100% 40px, 100% calc(100% - 14px), calc(100% - 4px) calc(100% - 4px), calc(100% - 14px) 100%, 14px 100%, 4px calc(100% - 4px), 0 calc(100% - 14px))";

/* posição de cada folha: a da frente, a de trás à esquerda e a de trás à direita */
const PAPER = [
  "z-30 top-[24%] group-hover/folder:top-[18%] group-data-[open=true]/folder:top-[18%]",
  "z-20 top-[19%] -rotate-3 group-hover/folder:top-[11%] group-hover/folder:-translate-x-[5%] group-hover/folder:-rotate-6 group-data-[open=true]/folder:top-[11%] group-data-[open=true]/folder:-translate-x-[5%] group-data-[open=true]/folder:-rotate-6",
  "z-10 top-[16%] rotate-3 group-hover/folder:top-[7%] group-hover/folder:translate-x-[5%] group-hover/folder:rotate-6 group-data-[open=true]/folder:top-[7%] group-data-[open=true]/folder:translate-x-[5%] group-data-[open=true]/folder:rotate-6",
];

const EASE = "cubic-bezier(.22,1,.36,1)";
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Quanto mover e encolher o elemento grande para ele ficar em cima da folha dentro da pasta. */
function toPaper(big: HTMLElement, paper: HTMLElement) {
  const a = big.getBoundingClientRect();
  const b = paper.getBoundingClientRect();
  return `translate(${b.left - a.left}px, ${b.top - a.top}px) scale(${b.width / a.width})`;
}

/* Pasta de vidro com as telas do projeto saindo de dentro. Clicar numa tela a tira da pasta e amplia;
   clicar na frente de vidro abre a pasta (útil no toque). Visual inspirado em
   https://21st.dev/@kedhareswer/components/glass-folder-cards (implementação própria). */
export function ProjectFolder({
  project,
  active,
  onSelect,
}: {
  project: Project;
  active: number;
  onSelect: (i: number) => void;
}) {
  const t = useT().projects.zoom;
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  // a tela escolhida está erguida, fora da pasta: é de lá que ela amplia e é para lá que volta
  const [out, setOut] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const big = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const papers = useRef<(HTMLButtonElement | null)[]>([]);
  const closing = useRef(false);

  const count = project.slides.length;
  const slide = project.slides[active];
  // sem "all": a visibilidade da folha precisa trocar na hora
  const move = "transition-[top,height,translate,rotate] duration-500 ease-out motion-reduce:transition-none";

  // trava a rolagem da página enquanto a tela está ampliada
  useLayoutEffect(() => {
    if (!zoomed) return;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [zoomed]);

  // a tela sai da posição da folha e voa até o centro
  useLayoutEffect(() => {
    const d = dialog.current;
    const paper = papers.current[active];
    if (!zoomed || !d || d.open || !big.current || !paper) return;
    d.showModal();
    if (reducedMotion()) return;
    big.current.animate([{ transform: toPaper(big.current, paper) }, { transform: "none" }], { duration: 500, easing: EASE });
    backdrop.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
  }, [zoomed, active]);

  function enlarge(i: number) {
    if (out) return;
    onSelect(i);
    setOut(true);
    // espera a folha sair da pasta antes de ampliar
    window.setTimeout(() => setZoomed(true), reducedMotion() ? 0 : 500);
  }

  async function close() {
    const paper = papers.current[active];
    if (closing.current) return;
    closing.current = true;
    if (!reducedMotion() && big.current && paper) {
      const options = { duration: 400, easing: EASE, fill: "forwards" } as const;
      const fade = backdrop.current?.animate([{ opacity: 1 }, { opacity: 0 }], options);
      const fly = big.current.animate([{ transform: "none" }, { transform: toPaper(big.current, paper) }], options);
      await fly.finished;
      dialog.current?.close();
      fly.cancel();
      fade?.cancel();
    } else {
      dialog.current?.close();
    }
    setZoomed(false);
    setOut(false); // a folha desliza de volta para dentro, por trás da frente
    closing.current = false;
  }

  const step = (by: number) => onSelect((active + by + count) % count);
  const control =
    "grid size-11 cursor-pointer place-items-center rounded-control border border-line bg-raised text-ink transition-colors hover:border-accent";

  return (
    <div data-open={open || out} className="group/folder relative mx-auto aspect-[4/3] w-full max-w-md">
      {/* fundo da pasta */}
      <span aria-hidden="true" style={{ clipPath: FOLDER_SHAPE }} className="absolute inset-x-0 bottom-0 top-[3%] bg-[color-mix(in_srgb,var(--ink)_20%,var(--bg))]" />

      {project.slides.map((s, i) => (
        <button
          key={s.file}
          ref={(el) => {
            papers.current[i] = el;
          }}
          type="button"
          aria-label={`${t.open}: ${project.name}, ${s.label}`}
          onClick={() => enlarge(i)}
          className={cn(
            "absolute inset-x-[7%] block aspect-[1365/679] cursor-zoom-in overflow-hidden rounded-lg border border-line bg-raised shadow-xl",
            move,
            PAPER[Math.min((i - active + count) % count, PAPER.length - 1)],
            out && i === active && "top-0! translate-x-0! rotate-0!",
            zoomed && i === active && "invisible",
          )}
        >
          <Screen slide={s} missing={project.missingLabel} />
        </button>
      ))}

      {/* frente de vidro */}
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        style={{ clipPath: FOLDER_SHAPE }}
        className={cn(
          "absolute inset-x-0 bottom-0 z-40 flex h-[48%] cursor-pointer flex-col items-start justify-end bg-raised/90 bg-[linear-gradient(to_bottom,color-mix(in_srgb,var(--ink)_14%,transparent),color-mix(in_srgb,var(--ink)_6%,transparent))] px-5 py-2 text-left backdrop-blur-xl group-hover/folder:h-[27%] group-data-[open=true]/folder:h-[27%] sm:px-7 sm:py-4",
          move,
        )}
      >
        <span className="font-display text-lg font-bold sm:text-xl">{project.name}</span>
      </button>

      {zoomed && (
        <dialog
          ref={dialog}
          aria-label={`${project.name}, ${slide.label}`}
          onCancel={(e) => {
            e.preventDefault();
            close();
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") step(-1);
            if (e.key === "ArrowRight") step(1);
          }}
          className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-4 text-ink backdrop:bg-transparent"
        >
          <div ref={backdrop} aria-hidden="true" onClick={close} className="absolute inset-0 cursor-zoom-out bg-bg/90 backdrop-blur-md" />
          <div className="pointer-events-none relative flex h-full flex-col items-center justify-center gap-4">
            <div
              ref={big}
              className="pointer-events-auto aspect-[1365/679] w-[min(100%,calc((100dvh-10rem)*2.01))] max-w-[1365px] origin-top-left overflow-hidden rounded-surface border border-line bg-raised shadow-2xl"
            >
              <Screen slide={slide} missing={project.missingLabel} />
            </div>
            <div className="pointer-events-auto flex items-center gap-3">
              <button type="button" onClick={() => step(-1)} aria-label={t.prev} className={control}>
                <ArrowLeft size={18} aria-hidden="true" />
              </button>
              <p aria-live="polite" className="min-w-36 text-center font-mono text-xs text-muted">
                {slide.label} · {active + 1}/{count}
              </p>
              <button type="button" onClick={() => step(1)} aria-label={t.next} className={control}>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
              <button type="button" onClick={close} aria-label={t.close} className={control}>
                <X size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
}
