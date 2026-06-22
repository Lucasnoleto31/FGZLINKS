"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Reveal, stagger } from "@/components/motion/Reveal";
import { LinkCard } from "@/components/LinkCard";
import { linkGroups } from "@/lib/links";

export function LinksGrid() {
  return (
    <section id="links" className="scroll-mt-20 py-20 md:py-24">
      <Container>
        {/* Cabeçalho da seção */}
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium tracking-wide text-accent">
            Acesso rápido
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-text md:text-4xl">
            Todos os links, organizados.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Do primeiro passo gratuito aos programas avançados. Escolha por
            onde entrar no ecossistema do Fabrício Gonçalvez.
          </p>
        </Reveal>

        {/* Grupos */}
        <div className="mt-14 flex flex-col gap-16">
          {linkGroups.map((group) => (
            <div key={group.id} id={group.id} className="scroll-mt-24">
              <Reveal className="mb-7 flex flex-col gap-1 border-l-2 border-accent/60 pl-4">
                <h3 className="font-display text-xl font-semibold tracking-tight text-text">
                  {group.title}
                </h3>
                <p className="text-sm text-muted">{group.subtitle}</p>
              </Reveal>

              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
              >
                {group.items.map((item) => (
                  <LinkCard key={item.label} item={item} />
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
