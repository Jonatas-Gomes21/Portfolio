"use client";

import { useT } from "@/components/providers";
import Elias from "@/components/ui/elias-author-hero";
import "./hero.css";

/* Hero editorial (componente Elias) reduzido ao nome no centro e à apresentação ao lado. */
export function Hero() {
  const t = useT();
  const { hero } = t;

  return (
    <div className="relative">
      <ul className="hero-status">
        {hero.status.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <Elias
        className="elias-pz"
        name={{ first: "Jonatas", last: "Gomes" }}
        intro={{ roles: hero.roles, headline: [hero.title], description: hero.sub }}
        actions={[
          { label: t.cta, href: "#contato" },
          { label: hero.secondary, href: "#projetos" },
        ]}
      />
    </div>
  );
}
