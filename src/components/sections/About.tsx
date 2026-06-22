"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";

const stats = [
  { value: "2006", label: "operando o mercado" },
  { value: "Top 5", label: "Top Traders InfoMoney 2025" },
  { value: "Milhares", label: "de alunos formados" },
];

export function About() {
  return (
    <section id="sobre" className="scroll-mt-20 border-t border-line py-20 md:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Imagem */}
          <Reveal className="order-1">
            <div className="relative mx-auto w-full max-w-sm lg:mx-0">
              <div className="pointer-events-none absolute -inset-3 rounded-3xl bg-accent/10 blur-2xl" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface">
                <Image
                  src="/brand/fabricio-2.png"
                  alt="Fabrício Gonçalvez em estúdio"
                  fill
                  sizes="(max-width: 1024px) 90vw, 380px"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/40 to-transparent" />
              </div>
            </div>
          </Reveal>

          {/* Texto */}
          <Reveal className="order-2" delay={0.1}>
            <p className="text-sm font-medium tracking-wide text-accent">
              Quem é o Fabrício
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-text md:text-4xl">
              Quase duas décadas operando o mercado com método, não com sorte.
            </h2>

            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
              <p>
                Fabrício Gonçalvez está no mercado desde 2006. Ao longo desses
                anos construiu um método próprio que une leitura de preço,
                estatística aplicada e gestão de risco, a base do que ele
                ensina como trading quantitativo.
              </p>
              <p>
                Reconhecido pela transparência sobre a realidade da profissão e
                pelo bordão <span className="text-text">“My friend”</span>, ficou
                em 5º lugar no Prêmio Top Traders InfoMoney 2025. Há anos dedica
                parte do tempo a ensinar quem quer operar com consistência.
              </p>
            </div>

            {/* Stats */}
            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-line pt-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="font-display text-2xl font-bold text-text md:text-3xl">
                    {s.value}
                  </dt>
                  <dd className="mt-1 text-sm leading-snug text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
