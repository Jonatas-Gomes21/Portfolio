"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import { useState } from "react";
import { useT } from "@/components/providers";
import { Eyebrow } from "@/components/site/eyebrow";
import { Reveal } from "@/components/site/reveal";

type Client = { name: string; logo: string; darkLogo?: boolean; color: string; ink: string; kind?: string; about?: string; href?: string };

const face = "absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-surface p-6 text-center backface-hidden";
// o fundo da frente segue a logo, não o tema: assim cada uma aparece na cor original
const front = (client: Client) => `border border-line shadow-xl ${client.darkLogo ? "bg-[#131518]" : "bg-white"}`;

function Logo({ client }: { client: Client }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/clientes/${client.logo}`} alt={client.name} loading="lazy" className="max-h-24 w-3/4 max-w-48 object-contain" />
  );
}

/* Card que vira no hover, no foco do teclado ou no toque. Visual inspirado em
   https://21st.dev/@rama/components/fancy-flip-card (implementação própria).
   Sem descrição para mostrar no verso, o card não vira. */
function FlipCard({ client }: { client: Client }) {
  const t = useT();
  const [flipped, setFlipped] = useState(false);

  if (!client.about) {
    return (
      <div className="relative h-52">
        <div className={`${face} ${front(client)}`}>
          <Logo client={client} />
        </div>
      </div>
    );
  }

  return (
    <div data-flipped={flipped} onMouseLeave={() => setFlipped(false)} className="group h-52 [perspective:1000px]">
      <div className="relative size-full transform-3d transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:rotate-y-180 group-has-[:focus-visible]:rotate-y-180 group-data-[flipped=true]:rotate-y-180 motion-reduce:transition-none">
        <button type="button" aria-expanded={flipped} onClick={() => setFlipped(!flipped)} className={`${face} ${front(client)} cursor-pointer`}>
          <Logo client={client} />
        </button>
        {/* verso: cor lisa da própria marca */}
        <div onClick={() => setFlipped(false)} style={{ background: client.color, color: client.ink }} className={`${face} rotate-y-180 shadow-xl`}>
          {/* três faixas de altura fixa: tipo, frase e botão ficam alinhados entre os cards */}
          <div className="flex size-full flex-col items-center">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em]">
              <span aria-hidden="true" className="h-0.5 w-6 rounded-full bg-current" />
              {client.kind}
            </p>
            <div className="flex flex-1 items-start pt-4">
              <p className="max-w-[22ch] text-balance font-display text-lg font-bold leading-snug tracking-tight">{client.about}</p>
            </div>
            <div className="flex h-10 items-center">
              {client.href && (
                <a
                  href={client.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-2 rounded-control border border-current px-4 py-2 text-sm font-medium transition-opacity hover:opacity-75"
                >
                  {t.clients.visit}
                  <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Marcas atendidas. */
export function Clients() {
  const t = useT();

  return (
    <section id="clientes" aria-labelledby="clients-title" className="bg-band px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Eyebrow n="05">{t.clients.eyebrow}</Eyebrow>
        <h2
          id="clients-title"
          className="mt-3 max-w-[22ch] text-balance font-display text-3xl font-bold tracking-tight md:text-5xl"
        >
          {t.clients.title}
        </h2>

        <ul className="mt-12 grid max-w-4xl gap-4 md:grid-cols-3">
          {t.clients.items.map((client, i) => (
            <Reveal as="li" key={i} delay={i * 0.08}>
              <FlipCard client={client} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
