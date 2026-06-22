import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { linkGroups } from "@/lib/links";

const generalLinks = [
  { label: "Sobre", href: "#sobre" },
  { label: "Projetos", href: "#projetos" },
  { label: "Reconhecimento", href: "#prova-social" },
  { label: "FAQ", href: "#faq" },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr] lg:gap-8">
          {/* Marca */}
          <div className="max-w-xs">
            <a href="#topo" className="flex items-center" aria-label="Fabrício Gonçalvez, página inicial">
              <Image
                src="/brand/fabricio-logo.png"
                alt="Fabrício Gonçalvez"
                width={793}
                height={214}
                className="h-7 w-auto"
              />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Trading quantitativo, comunidades e produtos. Todo o ecossistema
              do Fabrício Gonçalvez reunido em um só lugar.
            </p>
          </div>

          {/* Colunas a partir dos grupos de links */}
          {linkGroups.map((group) => (
            <nav key={group.id} aria-label={group.title}>
              <h3 className="font-display text-sm font-semibold text-text">
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {group.items.map((item) => {
                  const isExternal = !!item.href && /^https?:\/\//.test(item.href);
                  return (
                    <li key={item.label}>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={isExternal ? "_blank" : undefined}
                          rel={isExternal ? "noopener noreferrer" : undefined}
                          className="text-sm text-muted transition-colors hover:text-text"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <span className="text-sm text-faint">
                          {item.label} <span className="text-xs">(em breve)</span>
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
          ))}

          {/* Navegação geral */}
          <nav aria-label="Geral">
            <h3 className="font-display text-sm font-semibold text-text">Geral</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {generalLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-text"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Barra inferior */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-muted">
            © 2026 Fabrício Gonçalvez. Todos os direitos reservados.
          </p>
          <p className="text-xs text-faint">
            Materiais educacionais. Resultados passados não garantem resultados
            futuros.
          </p>
        </div>
      </Container>
    </footer>
  );
}
