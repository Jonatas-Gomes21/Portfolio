"use client";

import { ArrowUpRight, GithubLogo } from "@phosphor-icons/react";
import { useState } from "react";
import { useAsset } from "@/components/assets";
import { useT } from "@/components/providers";
import { Eyebrow } from "@/components/site/eyebrow";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { cn } from "@/lib/utils";
import type { Project, Slide } from "@/lib/content";

/* Uma tela do projeto; se o arquivo não existir em /public, vira um espaço marcado. */
function Screen({ slide, missing, className }: { slide: Slide; missing: string; className?: string }) {
  const exists = useAsset(`projects/${slide.file}`);

  if (!exists) {
    return (
      <div className={cn("grid place-items-center bg-sunken p-4 text-center font-mono text-xs text-muted", className)}>
        {missing}: {slide.file}
      </div>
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
      className={cn("object-cover object-top", className)}
    />
  );
}

/* Moldura de navegador com o domínio do projeto na barra. */
function BrowserFrame({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-surface border border-line bg-raised shadow-2xl">
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-2.5 rounded-full bg-line" />
          ))}
        </span>
        <span className="truncate font-mono text-xs text-muted">{new URL(url).host}</span>
      </div>
      <div className="relative aspect-[1365/679]">{children}</div>
    </div>
  );
}

/* Toque da cor do próprio site, restrito ao palco das telas. */
const TINT: Record<string, string> = {
  "amigo-pet": "#2f8f3a",
  fl23: "#d18f2e",
};

/* Um projeto por tela: a tela de um lado, texto do outro, alternando os lados. */
function ProjectRow({ project, flip }: { project: Project; flip: boolean }) {
  const [active, setActive] = useState(0);
  const tint = TINT[project.id] ?? "var(--accent)";

  return (
    <article id={project.id} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <div className={cn("lg:col-span-7", flip && "lg:order-2")}>
        <div
          className="rounded-surface p-4 sm:p-8"
          style={{ background: `linear-gradient(150deg, color-mix(in srgb, ${tint} 28%, transparent), color-mix(in srgb, ${tint} 6%, transparent))` }}
        >
          <div className="relative">
            <BrowserFrame url={project.demo.href}>
              {project.slides.map((slide, i) => (
                <div
                  key={slide.file}
                  aria-hidden={i !== active}
                  className={cn(
                    "absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none",
                    i !== active && "opacity-0",
                  )}
                >
                  <Screen slide={slide} missing={project.missingLabel} className="size-full" />
                </div>
              ))}
            </BrowserFrame>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap justify-center gap-1">
          {project.slides.map((slide, i) => (
            <button
              key={slide.file}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={cn(
                "cursor-pointer border-b-2 px-3 py-2 font-mono text-xs transition-colors",
                i === active ? "border-accent text-ink" : "border-transparent text-muted hover:text-ink",
              )}
            >
              {slide.label}
            </button>
          ))}
        </div>
      </div>

      <div className="lg:col-span-5">
        {project.status && (
          <p className="mb-3 flex items-center gap-2 font-mono text-xs text-muted">
            <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
            {project.status}
          </p>
        )}
        <h3 className="font-display text-4xl font-bold tracking-tight md:text-5xl">{project.name}</h3>
        <p className="mt-2 text-muted">{project.meta}</p>
        <p className="mt-5 text-lg leading-relaxed">{project.problem}</p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Stack">
          {project.chips.map((c) => (
            <li key={c}>
              <Chip>{c}</Chip>
            </li>
          ))}
        </ul>

        <details className="group mt-6 border-y border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between py-3 font-medium [&::-webkit-details-marker]:hidden">
            {project.builtLabel}
            <span aria-hidden="true" className="text-xl text-accent transition-transform group-open:rotate-45 motion-reduce:transition-none">
              +
            </span>
          </summary>
          <ul className="list-disc space-y-2 pb-4 pl-5 text-muted marker:text-accent">
            {project.built.map((b) => (
              <li key={b} className="leading-snug">
                {b}
              </li>
            ))}
          </ul>
        </details>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild size="md">
            <a href={project.demo.href} target="_blank" rel="noopener noreferrer">
              {project.demo.label}
              <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
            </a>
          </Button>
          {project.code && (
            <Button asChild variant="outline" size="md">
              <a href={project.code.href} target="_blank" rel="noopener noreferrer">
                <GithubLogo size={18} aria-hidden="true" />
                {project.code.label}
              </a>
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const t = useT();

  return (
    <section id="projetos" className="bg-band pb-12 md:pb-20" aria-labelledby="projetos-title">
      <div className="mx-auto max-w-6xl px-5 pb-6 pt-24 md:px-8 md:pt-32">
        <Eyebrow n="01">{t.projects.eyebrow}</Eyebrow>
        <h2
          id="projetos-title"
          className="mt-3 max-w-[22ch] text-balance font-display text-3xl font-bold tracking-tight md:text-5xl"
        >
          {t.projects.title}
        </h2>
      </div>
      <div className="mx-auto max-w-6xl space-y-28 px-5 pt-6 md:px-8">
        {t.projects.items.map((p, i) => (
          <ProjectRow key={p.id} project={p} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
