"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";

/** Marcas/empresas que orbitam os candlesticks. */
const projects = ["Quants", "Confraria", "Zero7", "4Selet", "Zeve", "Ventture", "Box"];

const ORBIT_DURATION = 44; // segundos por volta (lento e sóbrio)
const RADIUS_PCT = 39; // distância das marcas ao centro (% do container)

/** Dois candlesticks animados, "respirando" como um book ao vivo. */
function Candles() {
  return (
    <svg viewBox="0 0 160 130" className="h-28 w-28 md:h-32 md:w-32" aria-hidden>
      {/* Candle de alta (verde) */}
      <line x1="55" y1="14" x2="55" y2="118" stroke="var(--color-success)" strokeWidth="2.5" strokeLinecap="round" />
      <motion.rect
        x="44" width="22" rx="3"
        fill="var(--color-success)"
        y="52" height="52"
        style={{ transformBox: "fill-box", transformOrigin: "bottom" }}
        animate={{ scaleY: [1, 0.7, 1.12, 1] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Candle de baixa (vermelho) */}
      <line x1="105" y1="20" x2="105" y2="124" stroke="var(--color-danger)" strokeWidth="2.5" strokeLinecap="round" />
      <motion.rect
        x="94" width="22" rx="3"
        fill="var(--color-danger)"
        y="40" height="50"
        style={{ transformBox: "fill-box", transformOrigin: "top" }}
        animate={{ scaleY: [1, 1.18, 0.82, 1] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
      />
    </svg>
  );
}

export function Projects() {
  return (
    <section
      id="projetos"
      className="relative scroll-mt-20 overflow-hidden border-t border-line py-20 md:py-28"
    >
      {/* glow azul de fundo */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/8 blur-[120px]" />

      <Container className="relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium tracking-wide text-accent">
            Projetos &amp; empresas
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-text md:text-4xl">
            Um ecossistema construído ao redor do mercado.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Tudo o que você encontra aqui nasceu da prática. São projetos
            desenvolvidos para ajudar traders e investidores a tomarem decisões
            melhores, com mais método, gestão e confiança.
          </p>
        </Reveal>

        {/* Palco da órbita */}
        <div className="mt-14 flex justify-center">
          <div className="relative aspect-square w-full max-w-[400px] scale-90 sm:scale-100">
            {/* anéis decorativos */}
            <div className="absolute inset-0 rounded-full border border-line/70" />
            <div className="absolute inset-[14%] rounded-full border border-line/50" />
            <div className="absolute inset-[28%] rounded-full border border-dashed border-line/40" />

            {/* candlesticks no centro */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative grid place-items-center rounded-full border border-line bg-surface/80 p-6 backdrop-blur-sm">
                <Candles />
              </div>
            </div>

            {/* anel que gira com as marcas (CSS: sincronizado e suave) */}
            <div
              className="absolute inset-0"
              style={{ animation: `fgz-spin ${ORBIT_DURATION}s linear infinite`, willChange: "transform" }}
            >
              {projects.map((name, i) => {
                const angle = (i / projects.length) * 2 * Math.PI - Math.PI / 2;
                const left = 50 + RADIUS_PCT * Math.cos(angle);
                const top = 50 + RADIUS_PCT * Math.sin(angle);
                return (
                  <div
                    key={name}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${left}%`, top: `${top}%` }}
                  >
                    {/* contra-rotação na mesma duração mantém o texto na horizontal */}
                    <div
                      style={{
                        animation: `fgz-spin-rev ${ORBIT_DURATION}s linear infinite`,
                        willChange: "transform",
                      }}
                    >
                      <a
                        href="#produtos"
                        className="block whitespace-nowrap rounded-full border border-line bg-surface px-3.5 py-1.5 font-display text-xs font-semibold tracking-wide text-muted shadow-sm transition-[color,border-color,transform] duration-200 hover:scale-110 hover:border-accent/60 hover:text-text"
                      >
                        {name}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
