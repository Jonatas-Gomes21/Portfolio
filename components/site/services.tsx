"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import { Eyebrow } from "@/components/site/eyebrow";
import { useT } from "@/components/providers";
import { Reveal } from "@/components/site/reveal";

/* Os três serviços lado a lado, todos visíveis sem clique. No celular viram uma lista. */
export function Services() {
  const t = useT();

  return (
    <section
      aria-labelledby="services-title"
      className="bg-band px-5 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <Eyebrow n="03">{t.services.eyebrow}</Eyebrow>
        <h2
          id="services-title"
          className="mt-3 max-w-[22ch] text-balance font-display text-3xl font-bold tracking-tight md:text-5xl"
        >
          {t.services.title}
        </h2>

        <div className="mt-14 grid gap-12 lg:grid-cols-3 lg:gap-10">
          {t.services.items.map((item, i) => {
            const project = t.projects.items.find((p) => p.id === item.example);
            return (
              <Reveal key={i} delay={i * 0.08} className="flex flex-col border-t border-line pt-6">
                <span aria-hidden="true" className="font-display text-sm font-bold text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-4xl font-bold tracking-tight">{item.title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-muted">{item.text}</p>
                <ul className="mt-6 space-y-2">
                  {item.list.map((l) => (
                    <li key={l} className="flex items-center gap-3">
                      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent" />
                      {l}
                    </li>
                  ))}
                </ul>
                {project && (
                  <a
                    href={project.demo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 self-start font-mono text-xs text-muted underline-offset-4 hover:text-ink hover:underline"
                  >
                    {t.services.exampleLabel}: {project.name}
                    <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                  </a>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
