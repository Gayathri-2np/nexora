"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Sparkles,
  Code,
  Presentation,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { cn, slugify } from "@/lib/utils";
import { Reveal } from "@/components/ui/motion";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { GlowCard } from "@/components/ui/glow-card";

export function LearningPlatformSection({
  surface = "tint",
}: {
  surface?: "white" | "tint";
}) {
  const { learningPlatform } = SITE_CONFIG;
  const highlightIcons = [Sparkles, GraduationCap, Code, Presentation];

  return (
    <section
      id="learning"
      className={cn(
        "relative py-16 sm:py-24",
        surface === "tint" ? "bg-[#EFF3FA]" : "bg-[#FBFBFE]"
      )}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <GlowCard className="rounded-3xl p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <Badge
                  variant="violet"
                  className="uppercase tracking-[0.1em] text-[11px] font-bold"
                >
                  Associated Learning Platform — {learningPlatform.name}
                </Badge>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#11182C] leading-[1.12]">
                  {learningPlatform.heading}
                </h2>
                <p className="text-base sm:text-lg text-[#5F6676] leading-relaxed max-w-2xl">
                  {learningPlatform.description}
                </p>
                <p className="text-xs sm:text-sm text-[#5F6676]">
                  Operated as NEXORA&apos;s dedicated educational ecosystem at{" "}
                  <span className="font-semibold text-[#11182C]">
                    next-genlearners.com
                  </span>
                  , distinct from NEXORA&apos;s corporate software and IT
                  services.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {learningPlatform.highlights.map((item, idx) => {
                    const Icon = highlightIcons[idx % highlightIcons.length];
                    return (
                      <Link
                        key={item}
                        href={`/learning/${slugify(item)}`}
                        className="group rounded-xl bg-[#FBFBFE] border border-[#DCE2EE] px-4 py-3 flex items-center justify-between gap-3 hover:border-[#7638E8]/45 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="h-9 w-9 rounded-full bg-[#EFE8FD] text-[#7638E8] flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4" />
                          </div>
                          <h3 className="font-display text-sm font-bold text-[#11182C] group-hover:text-[#7638E8] transition-colors truncate">
                            {item}
                          </h3>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#7638E8] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0" />
                      </Link>
                    );
                  })}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    href="/learning"
                    className={cn(
                      buttonVariants({ variant: "gradient", size: "lg" })
                    )}
                  >
                    <span>Explore Learning Hub</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={learningPlatform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "lg" })
                    )}
                  >
                    <span>{learningPlatform.cta}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] lg:aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#DCE2EE] bg-[#EFF3FA] shadow-md group">
                  <Image
                    src="/images/learning-platform.jpg"
                    alt="NextGen Learners practical coding and AI workshop"
                    fill
                    sizes="(max-width: 1023px) 100vw, 440px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </GlowCard>
        </Reveal>
      </div>
    </section>
  );
}
