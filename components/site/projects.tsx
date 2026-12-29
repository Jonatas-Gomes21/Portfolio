"use client";

import { ArrowUpRight, GithubLogo } from "@phosphor-icons/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useState } from "react";
import { useT } from "@/components/providers";
import { Eyebrow } from "@/components/site/eyebrow";
import { ProjectFolder } from "@/components/site/project-folder";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/content";

/* Um projeto por tela: a tela de um lado, texto do outro, alternando os lados. */
function ProjectRow({ project, flip }: { project: Project; flip: boolean }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const panelId = `${project.id}-built`;

  return (
    <article id={project.id} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <div className={cn("lg:col-span-7", flip && "lg:order-2")}>
        <ProjectFolder project={project} active={active} onSelect={setActive} />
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

        <div className="mt-6 border-y border-line">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls={panelId}
            className="flex w-full cursor-pointer items-center justify-between py-3 text-left font-medium"
          >
            {project.builtLabel}
            <span aria-hidden="true" className={cn("text-xl text-accent transition-transform duration-300 motion-reduce:transition-none", open && "rotate-45")}>
              +
            </span>
          </button>
          {/* a altura anima via grid-template-rows (0fr → 1fr); fechado, o conteúdo fica inerte */}
          <div
            id={panelId}
            inert={!open}
            onTransitionEnd={(e) => {
              // a altura mudou: o ScrollTrigger das seções de baixo precisa recalcular onde travar
              if (e.target === e.currentTarget) ScrollTrigger.refresh();
            }}
            className={cn(
              "grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none",
              open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
            )}
          >
            <div className="overflow-hidden">
              <ul className="list-disc space-y-2 pb-4 pl-5 text-muted marker:text-accent">
                {project.built.map((b) => (
                  <li key={b} className="leading-snug">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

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
