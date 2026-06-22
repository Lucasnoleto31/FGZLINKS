"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";

const faqs = [
  {
    q: "Por onde eu começo?",
    a: "Pelo conteúdo gratuito: o Curso Gratuito e o canal no YouTube. Quando quiser dar o próximo passo, é só escolher um dos produtos aqui da página.",
  },
  {
    q: "O que é o “trading quantitativo” do Fabrício?",
    a: "É a forma como ele opera desde 2006: unir leitura de preço, estatística aplicada e gestão de risco. Em vez de achismo, cada decisão tem critério e número por trás.",
  },
  {
    q: "O que são os robôs da Quants?",
    a: "São dois robôs, o Apollo e o Orion, que operam o mini índice da B3 de forma automática pelo MetaTrader 5. Você não precisa saber programar: a estratégia roda sozinha durante o pregão.",
  },
  {
    q: "Como funciona a Zero7?",
    a: "É uma mesa proprietária. Você passa por uma avaliação e, ao ser aprovado, opera uma conta financiada com bem mais capital do que teria na conta pessoal, com um plano de carreira para evoluir.",
  },
  {
    q: "Preciso de experiência prévia para começar?",
    a: "Não. Há conteúdo do básico ao avançado, então dá para começar do zero pelo curso gratuito e evoluir no seu ritmo.",
  },
  {
    q: "Qual a diferença entre a Zeve e a Box Asset?",
    a: "Na Zeve você abre sua própria conta e conta com a assessoria da equipe (em parceria com a Genial). A Box Asset é a gestora: cuida da gestão dos recursos para quem prefere não administrar tudo sozinho.",
  },
  {
    q: "Como tiro dúvidas ou falo com a equipe?",
    a: "Entrando na Comunidade você acompanha o dia a dia e consegue suporte. Os canais oficiais também estão todos reunidos aqui nesta página.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-20 border-t border-line py-20 md:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Cabeçalho */}
          <Reveal>
            <p className="text-sm font-medium tracking-wide text-accent">
              FAQ
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-text md:text-4xl">
              Perguntas frequentes
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Ainda em dúvida sobre por onde entrar? Comece pelo gratuito, que o
              resto vem no seu tempo.
            </p>
            <Button
              href="https://fabriciogoncalvez.com.br/b3"
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="md"
              className="mt-6"
            >
              Começar pelo curso grátis
            </Button>
          </Reveal>

          {/* Lista */}
          <Reveal delay={0.1}>
            <ul className="divide-y divide-line border-y border-line">
              {faqs.map((item, i) => {
                const isOpen = open === i;
                return (
                  <li key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left"
                    >
                      <span className="font-display text-base font-semibold text-text md:text-lg">
                        {item.q}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line text-muted"
                      >
                        <Plus size={16} />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-prose pb-5 text-base leading-relaxed text-muted">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
