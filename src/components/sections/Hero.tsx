"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Play, BadgeCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { fadeUp, stagger } from "@/components/motion/Reveal";
import { BrandsMarquee } from "@/components/BrandsMarquee";

export function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden pt-28 pb-20 md:pt-32 md:pb-28">
      {/* Fundo: grid fino + glow azul pontual */}
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_55%_at_30%_0%,#000_55%,transparent_100%)]" />
      <div className="pointer-events-none absolute -left-20 top-0 h-80 w-[34rem] rounded-full bg-accent/10 blur-[110px]" />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
          {/* Coluna de texto — alinhada à esquerda */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="min-w-0 text-left"
          >
            <motion.h1
              variants={fadeUp}
              className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-text md:text-5xl xl:text-6xl"
            >
              Tudo o que você precisa para{" "}
              <span className="text-accent">evoluir no mercado.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted"
            >
              Acesse todos os produtos, treinamentos, comunidades e canais
              oficiais do Fabrício Gonçalvez.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-5 text-sm text-faint"
            >
              Trader desde 2006 e Top 5 no Top Traders InfoMoney 2025.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <Button
                href="https://fabriciogoncalvez.com.br/b3"
                target="_blank"
                rel="noopener noreferrer"
                variant="accent"
                size="lg"
                className="group w-full sm:w-auto"
              >
                Começar pelo curso grátis
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button href="#links" variant="secondary" size="lg" className="w-full sm:w-auto">
                <Play size={16} className="text-accent" />
                Ver todos os links
              </Button>
            </motion.div>

          </motion.div>

          {/* Coluna do retrato */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-sm lg:mx-0 lg:ml-auto"
          >
            {/* glow atrás do retrato */}
            <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-accent/10 blur-2xl" />

            {/* Moldura do retrato */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface">
              <div className="bg-grid absolute inset-0 opacity-40" />
              <Image
                src="/brand/fabricio-1.png"
                alt="Fabrício Gonçalvez"
                fill
                priority
                sizes="(max-width: 1024px) 80vw, 400px"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg/95" />

              {/* Nome + selo no rodapé do card */}
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-5">
                <div>
                  <p className="font-display text-base font-semibold text-text">
                    Fabrício Gonçalvez
                  </p>
                  <p className="text-sm text-muted">Sócio Genial Investimentos</p>
                </div>
                <span className="grid h-9 w-9 place-items-center rounded-full border border-accent/40 bg-accent-soft text-accent">
                  <BadgeCheck size={18} />
                </span>
              </div>
            </div>

          </motion.div>
        </div>
      </Container>

      {/* Faixa de marcas — largura total */}
      <div className="relative mt-16 border-t border-line/60 pt-10 md:mt-20">
        <Container>
          <p className="text-center text-xs tracking-wide text-faint">
            Marcas &amp; projetos
          </p>
        </Container>
        <div className="mt-6">
          <BrandsMarquee />
        </div>
      </div>
    </section>
  );
}
