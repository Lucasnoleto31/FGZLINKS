"use client";

import { motion } from "framer-motion";
import { Quote, Star, Trophy } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal, stagger, fadeUp } from "@/components/motion/Reveal";

/** Reconhecimento factual (associações reais — fontes: InfoMoney, BTG, Nelogica, XP). */
const press = ["InfoMoney", "Genial Investimentos", "Nelogica", "XP"];

/**
 * Depoimentos de EXEMPLO — placeholders fictícios para o cliente substituir
 * por depoimentos reais. Cada card mostra o selo "exemplo".
 */
const testimonials = [
  {
    quote:
      "Parei de operar no achismo. O método deu nome e número pra cada decisão que eu já tomava no escuro.",
    name: "Ricardo M.",
    role: "Aluno Quants",
  },
  {
    quote:
      "A consistência mudou quando entendi gestão de risco de verdade. Hoje minha curva é outra.",
    name: "Bianca S.",
    role: "Aluna Confraria",
  },
  {
    quote:
      "Comecei pelo curso gratuito sem saber nada. A didática do Fabrício encurta anos de tentativa e erro.",
    name: "André L.",
    role: "Aluno do Curso",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5" aria-label="5 de 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={14} className="fill-accent text-accent" />
      ))}
    </div>
  );
}

export function SocialProof() {
  return (
    <section
      id="prova-social"
      className="scroll-mt-20 border-t border-line py-20 md:py-28"
    >
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium tracking-wide text-accent">
            Reconhecimento
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-text md:text-4xl">
            Reconhecido por quem move o mercado.
          </h2>
        </Reveal>

        {/* Faixa de imprensa/parceiros */}
        <Reveal className="mt-10" delay={0.05}>
          <p className="text-center text-xs tracking-wide text-faint">
            Presença e reconhecimento
          </p>
          <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {press.map((name) => (
              <li
                key={name}
                className="font-display text-lg font-semibold tracking-tight text-faint transition-colors hover:text-text"
              >
                {name}
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Destaque do prêmio */}
        <Reveal className="mx-auto mt-12 max-w-2xl" delay={0.1}>
          <div className="flex items-center gap-4 rounded-xl border border-accent/30 bg-accent-soft px-6 py-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-accent/15 text-accent">
              <Trophy size={22} />
            </span>
            <p className="text-pretty text-base text-text">
              <span className="font-semibold">5º lugar</span> no Prêmio{" "}
              <span className="font-semibold">Top Traders InfoMoney 2025</span>,
              entre os melhores traders do Brasil.
            </p>
          </div>
        </Reveal>

        {/* Depoimentos (exemplos) */}
        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {testimonials.map((t) => (
            <motion.li
              key={t.name}
              variants={fadeUp}
              className="relative flex flex-col gap-4 rounded-xl border border-line bg-surface p-6"
            >
              <span className="absolute right-4 top-4 rounded-full bg-white/5 px-2 py-0.5 text-[10px] tracking-wide text-faint">
                Exemplo
              </span>
              <Quote size={22} className="text-accent/70" />
              <blockquote className="text-pretty text-base leading-relaxed text-text">
                {t.quote}
              </blockquote>
              <div className="mt-auto flex items-center gap-3 pt-2">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white/5 font-display text-sm font-semibold text-muted">
                  {t.name.split(" ").map((p) => p[0]).join("")}
                </span>
                <div>
                  <p className="font-display text-sm font-semibold text-text">{t.name}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                </div>
                <div className="ml-auto">
                  <Stars />
                </div>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}
