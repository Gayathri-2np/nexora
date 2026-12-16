import React from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  badgeVariant?: "blue" | "violet" | "subtle";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "space-y-3.5",
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl text-left",
        className
      )}
    >
      {eyebrow && (
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#1F6FEB]">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#11182C] leading-[1.12]">
        {title}{" "}
        {highlight && <span className="brand-gradient-text">{highlight}</span>}
      </h2>
      {description && (
        <p className="text-base sm:text-lg text-[#5F6676] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
}

export function PageHero({
  eyebrow,
  title,
  highlight,
  description,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#FBFBFE] pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-[#DCE2EE]">
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-[36rem] rounded-full bg-[#1F6FEB]/8 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-24 right-10 h-60 w-60 rounded-full bg-[#7638E8]/8 blur-[100px]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
        <div className="flex justify-center">
          <Badge variant="blue" className="uppercase tracking-[0.1em] text-[11px] font-bold">
            {eyebrow}
          </Badge>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#11182C] max-w-4xl mx-auto leading-[1.1]">
          {title}{" "}
          {highlight && <span className="brand-gradient-text">{highlight}</span>}
        </h1>
        <p className="text-base sm:text-lg text-[#5F6676] max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}
