"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

/** Logos das marcas. `invert` corrige logos escuros (QUANTS é preto). */
const logos = [
  { src: "/brand/quants-logo.png", alt: "Quants Capital", invert: true },
  { src: "/brand/confraria-logo.png", alt: "Confraria do Mercado" },
  { src: "/brand/zero7-logo.png", alt: "Zero7" },
  { src: "/brand/4selet-logo.png", alt: "4Selet" },
  { src: "/brand/zeve-logo.png", alt: "Zeve" },
  { src: "/brand/ventture-logo.png", alt: "Ventture" },
  { src: "/brand/box-logo.png", alt: "Box Asset" },
];

export function BrandsMarquee() {
  const row = [...logos, ...logos];
  return (
    <div className="relative w-full min-w-0 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
      <ul
        className="flex w-max items-center"
        style={{ animation: "fgz-marquee 40s linear infinite", willChange: "transform" }}
      >
        {row.map((logo, i) => (
          <li key={i} className="mx-7 shrink-0">
            {/* Slot de tamanho fixo: todas as marcas ocupam a mesma caixa */}
            <div className="relative h-7 w-[116px]">
              <Image
                src={logo.src}
                alt={logo.alt}
                fill
                sizes="116px"
                unoptimized
                className={cn(
                  "object-contain opacity-80 transition-opacity hover:opacity-100",
                  logo.invert && "invert"
                )}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
