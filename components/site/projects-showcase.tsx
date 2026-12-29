"use client";

import { ArrowUpRight, GithubLogo } from "@phosphor-icons/react";
import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useAsset } from "@/components/assets";
import { useT } from "@/components/providers";
import { Eyebrow } from "@/components/site/eyebrow";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { cn } from "@/lib/utils";
import type { Project, Slide } from "@/lib/content";

/* Captura mobile de cada projeto, usada no celular sobreposto à moldura do navegador. */
const PHONE: Record<string, string> = {
  "amigo-pet": "/projects/ring/amigo-1.jpg",
  fl23: "/projects/ring/fl23-1.jpg",
};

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

/* Trecho do texto. Ao cruzar o meio da janela, avisa qual tela mostrar.
   No mobile (e com prefers-reduced-motion) a própria tela aparece acima do texto. */
function Step({
  index,
  onActive,
  project,
  children,
}: {
  index: number;
  onActive: (index: number) => void;
  project: Project;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-50% 0px -50% 0px" });
  const slide = project.slides[index];

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <div ref={ref} className="flex flex-col justify-center motion-safe:lg:min-h-[80vh]">
      {slide && (
        <div className="mb-6 motion-safe:lg:hidden">
          <BrowserFrame url={project.demo.href}>
            <Screen slide={slide} missing={project.missingLabel} className="absolute inset-0 size-full" />
          </BrowserFrame>
        </div>
      )}
      {children}
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-xs uppercase tracking-wider text-muted">{children}</p>;
}

/* Um projeto: o texto rola de um lado e a tela fica fixa do outro, trocando a cada trecho. */
function ProjectShowcase({ project, flip }: { project: Project; flip: boolean }) {
  const [active, setActive] = useState(0);
  const phone = PHONE[project.id];

  return (
    <article id={project.id} className="mx-auto max-w-6xl px-5 py-12 md:px-8 motion-safe:lg:grid motion-safe:lg:grid-cols-12 motion-safe:lg:gap-16">
      <div className={cn("space-y-16 lg:col-span-5", flip && "lg:order-2")}>
        <Step index={0} project={project} onActive={setActive}>
          <h3 className="font-display text-4xl font-bold tracking-tight md:text-6xl">{project.name}</h3>
          {project.status && (
            <span className="mt-4 inline-block self-start rounded-control bg-accent px-3 py-1 font-mono text-xs font-medium text-on-accent">
              {project.status}
            </span>
          )}
          <p className="mb-8 mt-4 text-lg text-muted md:text-xl">{project.meta}</p>
          <Label>{project.problemLabel}</Label>
          <p className="mt-2 text-lg leading-relaxed">{project.problem}</p>
        </Step>

        <Step index={1} project={project} onActive={setActive}>
          <Label>{project.builtLabel}</Label>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-lg marker:text-accent">
            {project.built.map((b) => (
              <li key={b} className="leading-snug">
                {b}
              </li>
            ))}
          </ul>
        </Step>

        <Step index={2} project={project} onActive={setActive}>
          <ul className="flex flex-wrap gap-2" aria-label="Stack">
            {project.chips.map((c) => (
              <li key={c}>
                <Chip>{c}</Chip>
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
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
        </Step>
      </div>

      <div className={cn("hidden lg:col-span-7", "motion-safe:lg:block", flip && "lg:order-1")}>
        <div className="sticky top-0 flex h-screen flex-col justify-center">
          <div className="relative pb-20">
            <BrowserFrame url={project.demo.href}>
              {project.slides.map((slide, i) => (
                <div
                  key={slide.file}
                  aria-hidden={i !== active}
                  className={cn("absolute inset-0 transition-opacity duration-500", i !== active && "opacity-0")}
                >
                  <Screen slide={slide} missing={project.missingLabel} className="size-full" />
                </div>
              ))}
            </BrowserFrame>
            {phone && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={phone}
                alt=""
                width="468"
                height="1080"
                loading="lazy"
                className={cn(
                  "absolute bottom-0 aspect-[468/1080] w-[22%] rounded-[1.5rem] border-4 border-line object-cover shadow-2xl",
                  flip ? "-left-4" : "-right-4",
                )}
              />
            )}
          </div>
          <ul className="mt-6 flex justify-center gap-2" aria-hidden="true">
            {project.slides.map((slide, i) => (
              <li
                key={slide.file}
                className={cn(
                  "rounded-control border px-3 py-1 font-mono text-xs transition-colors",
                  i === active ? "border-accent bg-accent text-on-accent" : "border-line text-muted",
                )}
              >
                {slide.label}
              </li>
            ))}
          </ul>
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
      {t.projects.items.map((p, i) => (
        <ProjectShowcase key={p.id} project={p} flip={i % 2 === 1} />
      ))}
    </section>
  );
}
