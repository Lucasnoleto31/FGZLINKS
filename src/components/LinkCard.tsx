"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { fadeUp } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";
import type { LinkItem } from "@/lib/links";

export function LinkCard({ item }: { item: LinkItem }) {
  const {
    label,
    description,
    href,
    icon: Icon,
    premium,
    badge,
    logo,
    logoInvert,
    comingSoon,
  } = item;
  const isExternal = !!href && /^https?:\/\//.test(href);

  const inner = (
    <>
      {/* Capa visual */}
      <div className="relative h-28 overflow-hidden rounded-lg border border-line bg-gradient-to-br from-surface-2 to-surface">
        <div className="bg-grid absolute inset-0 opacity-30" />
        <div
          className={cn(
            "absolute inset-0",
            premium ? "bg-accent/[0.06]" : "bg-white/[0.02]"
          )}
        />
        <div className="absolute inset-0 grid place-items-center p-6">
          {logo ? (
            <div className="relative h-10 w-40 transition-transform duration-300 group-hover:scale-105">
              <Image
                src={logo}
                alt={label}
                fill
                sizes="160px"
                unoptimized
                className={cn("object-contain", logoInvert && "invert")}
              />
            </div>
          ) : (
            <span className="grid h-14 w-14 place-items-center rounded-xl bg-bg/40 text-accent ring-1 ring-line transition-transform duration-300 group-hover:scale-105">
              <Icon size={26} strokeWidth={1.75} />
            </span>
          )}
        </div>

        {/* Selo no canto da capa */}
        {(badge || comingSoon) && (
          <span
            className={cn(
              "absolute right-3 top-3 rounded-full px-2 py-0.5 text-xs font-medium",
              comingSoon
                ? "bg-bg/70 text-faint"
                : premium
                  ? "bg-accent text-accent-fg"
                  : "bg-bg/70 text-muted"
            )}
          >
            {comingSoon ? "Em breve" : badge}
          </span>
        )}
      </div>

      {/* Conteúdo */}
      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-display text-lg font-semibold tracking-tight text-text">
            {label}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{description}</p>
        </div>
        {!comingSoon && (
          <ArrowUpRight
            size={18}
            className="mt-1 shrink-0 text-faint transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
          />
        )}
      </div>
    </>
  );

  const baseClass = cn(
    "group relative flex flex-col rounded-xl border bg-surface p-4 transition-colors duration-200",
    comingSoon
      ? "border-line/70 opacity-75"
      : "border-line hover:border-accent/50 focus-visible:border-accent"
  );

  if (comingSoon) {
    return (
      <motion.div variants={fadeUp} className={baseClass} aria-disabled="true">
        {inner}
      </motion.div>
    );
  }

  return (
    <motion.a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      variants={fadeUp}
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className={baseClass}
    >
      {inner}
    </motion.a>
  );
}
