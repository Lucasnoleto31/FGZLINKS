---
name: frontend-design
description: >-
  Sistema de design do projeto (UI/UX Pro Max). Use ao criar ou ajustar
  qualquer interface, componente, página ou estilo: define escala de
  tipografia, grid de espaçamento de 8px, tokens de cor e padrões de
  componente. Aplique sempre que houver trabalho de UI/CSS/Tailwind.
---

# Frontend Design — UI/UX Pro Max

Regras obrigatórias para toda interface deste projeto. Siga-as antes de
escrever qualquer JSX/CSS. O objetivo é uma UI intencional, consistente e
com personalidade — **não** o visual genérico de template.

---

## ⛔ Regra de ouro: evite a estética genérica de IA

A "estética genérica de IA" é o padrão a **evitar**. Sintomas:

- Gradiente roxo→azul em tudo (hero, botões, cards).
- Cards brancos com sombra grande e borda arredondada exagerada flutuando em fundo cinza-claro.
- Emoji como ícone de feature (🚀 ⚡ ✨) e títulos tipo "Supercharge your workflow".
- Glassmorphism/blur sem propósito, blobs coloridos de fundo aleatórios.
- Centralização vertical de tudo, espaçamento uniforme e sem hierarquia.
- Copy vazia e superlativa ("Seamless", "Effortless", "Next-level").

**Em vez disso:** hierarquia clara, contraste real, uma cor de destaque usada
com parcimônia, tipografia com peso e tamanho variados, assimetria proposital,
detalhes específicos do produto. Quando em dúvida, prefira **menos** efeito e
**mais** intenção.

---

## 1. Escala de tipografia

Escala modular (razão ~1.25 / major third) ancorada em 16px. Use estes passos —
não invente tamanhos intermediários.

| Token        | rem    | px  | Uso                                   |
| ------------ | ------ | --- | ------------------------------------- |
| `text-xs`    | 0.75   | 12  | Labels, captions, metadados           |
| `text-sm`    | 0.875  | 14  | Texto secundário, UI densa            |
| `text-base`  | 1.0    | 16  | Corpo de texto (padrão)               |
| `text-lg`    | 1.25   | 20  | Subtítulos, lead paragraph            |
| `text-xl`    | 1.5    | 24  | Título de card / seção menor          |
| `text-2xl`   | 1.875  | 30  | Título de seção                       |
| `text-3xl`   | 2.25   | 36  | Título de página                      |
| `text-4xl`   | 3.0    | 48  | Hero secundário                       |
| `text-5xl`   | 3.75   | 60  | Hero principal                        |

Regras:
- **Pesos:** 400 (corpo), 500 (UI/labels), 600 (subtítulos), 700 (títulos). Evite 800/900 exceto num único hero.
- **Line-height:** corpo `1.5–1.6`; títulos `1.1–1.25`.
- **Tracking:** títulos grandes levam `letter-spacing: -0.02em`; caps/labels levam `+0.02em`.
- **Medida (line length):** corpo de texto entre 60–75 caracteres (`max-w-prose` / `~65ch`).
- **No máximo 2 famílias:** uma display/sans para títulos e UI, uma para corpo (pode ser a mesma).

---

## 2. Sistema de espaçamento — grid base 8px

Todo espaçamento (margin, padding, gap) é múltiplo de **8px**. Use 4px apenas
para ajustes ópticos finos (ícone↔texto). Mapeie para a escala do Tailwind
(`1` = 4px, `2` = 8px, ...).

| Step | px  | Tailwind | Uso típico                          |
| ---- | --- | -------- | ----------------------------------- |
| xs   | 4   | `1`      | Gap ícone/texto, ajuste óptico      |
| sm   | 8   | `2`      | Padding interno compacto            |
| md   | 16  | `4`      | Padding padrão de componente        |
| lg   | 24  | `6`      | Gap entre elementos relacionados    |
| xl   | 32  | `8`      | Separação entre blocos              |
| 2xl  | 48  | `12`     | Espaço entre seções                 |
| 3xl  | 64  | `16`     | Respiro de seção em página          |
| 4xl  | 96  | `24`     | Espaço vertical de hero/landing     |

Regras:
- Use **gap** (fl/grid) em vez de margins soltas sempre que possível.
- Espaçamento **vertical** de seção: `py-16` a `py-24`. Não aperte seções.
- Container: `max-w-6xl mx-auto px-4 md:px-6 lg:px-8`.
- Densidade consistente: não misture `p-3` e `p-5` em componentes irmãos.

---

## 3. Tokens de cor

Três famílias: **primária**, **neutra** e **destaque**. Defina como CSS
variables e referencie via Tailwind. Cor de destaque = uso **pontual** (CTA,
foco, estado ativo), nunca em superfícies grandes.

```css
/* src/app/globals.css */
:root {
  /* Primária (marca / ações principais) */
  --color-primary-50:  #eef2ff;
  --color-primary-100: #e0e7ff;
  --color-primary-500: #4f46e5;  /* base */
  --color-primary-600: #4338ca;  /* hover */
  --color-primary-700: #3730a3;  /* active */

  /* Neutra (texto, superfícies, bordas) */
  --color-neutral-0:   #ffffff;
  --color-neutral-50:  #f8fafc;
  --color-neutral-100: #f1f5f9;
  --color-neutral-200: #e2e8f0;  /* bordas */
  --color-neutral-400: #94a3b8;  /* texto desabilitado */
  --color-neutral-600: #475569;  /* texto secundário */
  --color-neutral-900: #0f172a;  /* texto principal */

  /* Destaque (acento — uso pontual) */
  --color-accent-500:  #f59e0b;  /* base */
  --color-accent-600:  #d97706;

  /* Semânticos */
  --color-success: #16a34a;
  --color-warning: #d97706;
  --color-danger:  #dc2626;

  /* Papéis */
  --bg:        var(--color-neutral-0);
  --surface:   var(--color-neutral-50);
  --border:    var(--color-neutral-200);
  --text:      var(--color-neutral-900);
  --text-muted:var(--color-neutral-600);
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg:        var(--color-neutral-900);
    --surface:   #1e293b;
    --border:    #334155;
    --text:      var(--color-neutral-50);
    --text-muted:var(--color-neutral-400);
  }
}
```

Regras:
- **Contraste:** texto principal ≥ 4.5:1 (WCAG AA); UI/ícones ≥ 3:1.
- **60-30-10:** ~60% neutro (fundo/superfície), ~30% primária, ~10% destaque.
- Estados de hover/active vêm de passos **adjacentes** da mesma escala, não de cores novas.
- Foco visível sempre: `outline` ou `ring` na cor primária/destaque.

---

## 4. Padrões de componente

Padrões mínimos. Todo componente herda tokens acima; nada de valores mágicos.

**Botão**
- Alturas: `sm` 32px, `md` 40px, `lg` 48px (múltiplos de 8). Padding horizontal ≥ 16px.
- Variantes: `primary` (fundo primária), `secondary` (borda + fundo transparente), `ghost` (sem borda).
- Estados obrigatórios: default, hover, active, focus-visible, disabled, loading.
- Raio: `rounded-md` (8px). Transição `150ms ease`.

**Card / Superfície**
- `bg-surface border border-[--border] rounded-lg p-6`. Sombra sutil **ou** borda — não os dois fortes.
- Hierarquia interna: título (`text-xl/600`) → meta (`text-sm/muted`) → corpo (`text-base`).

**Input / Form**
- Altura 40px, `px-3`, borda neutra, foco com `ring` primária.
- Label sempre visível (`text-sm/500`), não placeholder-as-label. Mensagem de erro em `--color-danger`.

**Layout**
- Grid de 12 colunas em desktop; empilha em mobile. Breakpoints Tailwind padrão.
- **Mobile-first**: estilo base mobile, depois `md:`/`lg:`.

**Movimento (framer-motion)**
- Entradas curtas e sóbrias: `opacity` + `translateY(8–16px)`, `duration 0.2–0.4s`, `ease-out`.
- Stagger de lista no máximo `0.05s` por item. Respeite `prefers-reduced-motion`.
- Nada de bounce exagerado nem animação infinita decorativa.

**Acessibilidade**
- HTML semântico (`<button>`, `<nav>`, `<main>`...), `alt` em imagens, foco navegável por teclado, contraste AA.

---

## Checklist antes de entregar UI

- [ ] Tamanhos de fonte vêm da escala; pesos e line-heights coerentes.
- [ ] Todo espaçamento é múltiplo de 8 (4 só para ajuste óptico).
- [ ] Cores vêm dos tokens; destaque usado com parcimônia (regra 60-30-10).
- [ ] Componentes têm todos os estados (hover/focus/disabled).
- [ ] Contraste AA, foco visível, semântica e teclado OK.
- [ ] Passou no teste anti-"estética genérica de IA": tem hierarquia e intenção, não é template.
