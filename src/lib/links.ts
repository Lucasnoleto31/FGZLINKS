import type { LucideIcon } from "lucide-react";
import {
  PlayCircle,
  Camera,
  Users,
  GraduationCap,
  LineChart,
  Landmark,
  Crown,
  Presentation,
  Boxes,
  Building2,
  Rocket,
  Target,
  Gem,
  Crosshair,
} from "lucide-react";

export type LinkItem = {
  /** Nome exibido */
  label: string;
  /** Descrição curta (1-2 linhas) */
  description: string;
  /** URL destino (ausente quando o link ainda não existe) */
  href?: string;
  icon: LucideIcon;
  /** Logo da marca (exibido na capa do card quando presente) */
  logo?: string;
  /** Inverte o logo (para logos escuros sobre fundo escuro, ex.: QUANTS) */
  logoInvert?: boolean;
  /** Marca itens pagos/premium */
  premium?: boolean;
  /** Selo opcional (ex.: "Grátis", "Novo") */
  badge?: string;
  /** Sem link ainda → card não clicável com selo "Em breve" */
  comingSoon?: boolean;
};

export type LinkGroup = {
  id: string;
  title: string;
  subtitle: string;
  items: LinkItem[];
};

export const linkGroups: LinkGroup[] = [
  {
    id: "comece-aqui",
    title: "Comece por aqui",
    subtitle: "Conteúdo gratuito e os primeiros passos no ecossistema.",
    items: [
      {
        label: "Curso Gratuito",
        description:
          "Aprenda a operar a B3 do zero pelo método do Fabrício, sem pagar nada.",
        href: "https://fabriciogoncalvez.com.br/b3",
        icon: GraduationCap,
        badge: "Grátis",
      },
      {
        label: "Estratégias",
        description:
          "Alaska & Square, a principal estratégia do Fabrício no mini índice da B3.",
        href: "https://www.alaskasquare.com.br/",
        icon: Crosshair,
        badge: "Grátis",
      },
      {
        label: "YouTube",
        description:
          "Análises do mercado, aulas e bastidores novos toda semana no canal.",
        href: "https://www.youtube.com/@fabriciogoncalvez",
        icon: PlayCircle,
        badge: "Grátis",
      },
      {
        label: "Instagram",
        description:
          "Recados rápidos, bastidores e o dia a dia em @fabricio_goncalvez.",
        href: "https://www.instagram.com/fabricio_goncalvez/",
        icon: Camera,
      },
      {
        label: "Comunidade",
        description:
          "Grupo para trocar ideias e acompanhar o mercado com outros traders.",
        href: "https://comunidadefgz.vercel.app/",
        icon: Users,
      },
      {
        label: "Abertura de Contas",
        description:
          "Abra sua conta na Genial Investimentos com a assessoria da equipe.",
        href: "https://app.genialinvestimentos.com.br/abrir-conta?idAssessor=14253",
        icon: Landmark,
      },
    ],
  },
  {
    id: "produtos",
    title: "Produtos & Mentorias",
    subtitle: "Programas e ferramentas para quem quer ir além.",
    items: [
      {
        label: "Quants Robôs",
        description:
          "Robôs Apollo e Orion que operam o mini índice da B3 no automático, sem você precisar programar.",
        href: "https://www.quantsrobos.com/",
        icon: LineChart,
        logo: "/brand/quants-logo.png",
        logoInvert: true,
        premium: true,
        badge: "Principal",
      },
      {
        label: "Confraria",
        description:
          "O círculo fechado do mercado: mentoria de perto e networking com quem opera para valer.",
        icon: Crown,
        logo: "/brand/confraria-logo.png",
        premium: true,
        comingSoon: true,
      },
      {
        label: "Treinamento Presencial",
        description: "Imersão presencial e intensiva, ao vivo com o Fabrício.",
        icon: Presentation,
        premium: true,
        comingSoon: true,
      },
      {
        label: "Zero7",
        description:
          "Mesa proprietária: passe na avaliação e opere uma conta financiada, com muito mais capital.",
        href: "https://zero7.com.br/home/",
        icon: Target,
        logo: "/brand/zero7-logo.png",
        premium: true,
      },
      {
        label: "4Selet",
        description:
          "Plataforma para criar, vender e gerenciar produtos digitais, com área de membros e checkout próprios.",
        href: "https://4selet.com.br/",
        icon: Gem,
        logo: "/brand/4selet-logo.png",
        premium: true,
      },
      {
        label: "Box Asset",
        description:
          "Gestora de recursos: gestão profissional e de alta performance para investir sem cuidar de tudo sozinho.",
        href: "https://boxasset.com.br/",
        icon: Boxes,
        logo: "/brand/box-logo.png",
        premium: true,
      },
    ],
  },
  {
    id: "ecossistema",
    title: "Ecossistema",
    subtitle: "As empresas e iniciativas por trás de tudo.",
    items: [
      {
        label: "Zeve",
        description:
          "Escritório de investimentos parceiro da Genial, focado em renda variável e soluções sob medida.",
        href: "https://zeve.com.br/",
        icon: Building2,
        logo: "/brand/zeve-logo.png",
      },
      {
        label: "Ventture",
        description:
          "Casa de análise com carteiras recomendadas e radar de swing trade em ações.",
        href: "https://ventture.com.br/",
        icon: Rocket,
        logo: "/brand/ventture-logo.png",
      },
    ],
  },
];

/** Lista achatada (útil para contagens e SEO). */
export const allLinks: LinkItem[] = linkGroups.flatMap((g) => g.items);
