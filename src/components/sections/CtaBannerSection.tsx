"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/motion";
import { buttonVariants } from "@/components/ui/button";
import { GlowCard } from "@/components/ui/glow-card";
import { cn } from "@/lib/utils";

interface CtaBannerSectionProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  surface?: "white" | "tint";
}

export function CtaBannerSection({
  eyebrow = "Start With NEXORA",
  title,
  highlight,
  description,
  primaryLabel = "Start a Project",
  primaryHref = "/contact",
  secondaryLabel = "Explore Services",
  secondaryHref = "/services",
  surface = "white",
}: CtaBannerSectionProps) {
  return (
    <section
      className={cn(
        "relative py-16 sm:py-20",
        surface === "tint" ? "bg-[#EFF3FA]" : "bg-[#FBFBFE]"
      )}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <GlowCard
            dark
            className="rounded-3xl p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
          >
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{eyebrow}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                {title}{" "}
                {highlight && (
                  <span className="text-[#60A5FA]">{highlight}</span>
                )}
              </h2>
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                {description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0">
              <Link
                href={primaryHref}
                className={cn(
                  buttonVariants({ variant: "primary", size: "lg" }),
                  "w-full sm:w-auto"
                )}
              >
                <span>{primaryLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={secondaryHref}
                className={cn(
                  buttonVariants({ variant: "darkOutline", size: "lg" }),
                  "w-full sm:w-auto"
                )}
              >
                <span>{secondaryLabel}</span>
              </Link>
            </div>
          </GlowCard>
        </Reveal>
      </div>
    </section>
  );
}
