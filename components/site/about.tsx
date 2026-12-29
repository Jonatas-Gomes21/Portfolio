"use client";

import { DownloadSimple, WhatsappLogo } from "@phosphor-icons/react";
import Image from "next/image";
import { Eyebrow } from "@/components/site/eyebrow";
import { useT } from "@/components/providers";
import { useAsset } from "@/components/assets";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { links } from "@/lib/content";

export function About() {
  const t = useT();
  const hasPhoto = useAsset("me.jpeg");

  return (
    <section
      aria-labelledby="about-title"
      className="bg-band px-5 py-24 md:px-8 md:py-32"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-12 md:gap-16">
        <Reveal className="md:col-span-5">
          {hasPhoto ? (
            <Image
              src="/me.jpeg"
              alt={t.about.photoAlt}
              width={3024}
              height={4032}
              sizes="(min-width: 768px) 440px, 100vw"
              className="aspect-[4/5] w-full rounded-surface border border-line object-cover"
            />
          ) : (
            <div className="grid aspect-[4/5] w-full place-items-center rounded-surface border border-dashed border-line bg-raised p-6 text-center">
              <p className="font-mono text-sm text-muted">
                {t.about.photoMissing}: /public/me.jpeg
              </p>
            </div>
          )}
        </Reveal>

        <div className="md:col-span-7">
          <Eyebrow n="06">{t.about.eyebrow}</Eyebrow>
          <h2
            id="about-title"
            className="mt-3 text-balance font-display text-3xl font-bold tracking-tight md:text-5xl"
          >
            {t.about.title}
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed">
            {t.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="md">
              <a href={links.whatsapp} target="_blank" rel="noopener noreferrer">
                <WhatsappLogo size={18} aria-hidden="true" />
                {t.about.whatsapp}
              </a>
            </Button>
            <Button asChild variant="outline" size="md">
              <a href={links.resume} target="_blank" rel="noopener noreferrer">
                <DownloadSimple size={18} aria-hidden="true" />
                {t.about.resume}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
