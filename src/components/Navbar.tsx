"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Sobre", href: "#sobre" },
  { label: "Projetos", href: "#projetos" },
  { label: "Links", href: "#links" },
  { label: "Produtos", href: "#produtos" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "border-b transition-colors duration-300",
          scrolled
            ? "border-line bg-bg/80 backdrop-blur-md"
            : "border-transparent bg-transparent"
        )}
      >
        <Container>
          <nav className="flex h-16 items-center justify-between gap-4">
            {/* Marca */}
            <a href="#topo" className="flex items-center" aria-label="Fabrício Gonçalvez, página inicial">
              <Image
                src="/brand/fabricio-logo.png"
                alt="Fabrício Gonçalvez"
                width={793}
                height={214}
                priority
                className="h-7 w-auto"
              />
            </a>

            {/* Links — desktop */}
            <ul className="hidden items-center gap-1 md:flex">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="rounded-md px-3 py-2 text-sm text-muted transition-colors hover:text-text"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* CTA — desktop */}
            <div className="hidden md:block">
              <Button
                href="https://fabriciogoncalvez.com.br/b3"
                target="_blank"
                rel="noopener noreferrer"
                variant="accent"
                size="sm"
              >
                Curso grátis
              </Button>
            </div>

            {/* Toggle — mobile */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-md text-text md:hidden"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </nav>
        </Container>

        {/* Menu — mobile */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-line bg-bg/95 backdrop-blur-md md:hidden"
            >
              <Container>
                <ul className="flex flex-col gap-1 py-4">
                  {navItems.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="block rounded-md px-3 py-3 text-base text-muted transition-colors hover:bg-white/5 hover:text-text"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                  <li className="pt-2">
                    <Button
                      href="https://fabriciogoncalvez.com.br/b3"
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="accent"
                      size="md"
                      className="w-full"
                      onClick={() => setOpen(false)}
                    >
                      Curso grátis
                    </Button>
                  </li>
                </ul>
              </Container>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
