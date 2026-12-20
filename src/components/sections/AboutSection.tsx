"use client";

import React from "react";
import Image from "next/image";
import { Compass, Eye, HeartHandshake } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/site";
import type { AboutDetails } from "@/lib/backend/types";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { GlowCard } from "@/components/ui/glow-card";
import { cn } from "@/lib/utils";

export function AboutSection({
  surface = "tint",
  content = ABOUT_CONTENT,
}: {
  surface?: "white" | "tint";
  content?: AboutDetails;
}) {
  return (
    <section
      className={cn(
        "relative py-16 sm:py-24",
        surface === "tint" ? "bg-[#EFF3FA]" : "bg-[#FBFBFE]"
      )}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Engineering Collaboration Visual */}
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/3] lg:aspect-[4/5] w-full overflow-hidden rounded-3xl border border-[#DCE2EE] bg-white shadow-[0_22px_44px_-20px_rgba(17,24,44,0.24)] group">
              <Image
                src="/images/about-workspace.jpg"
                alt="Software engineers discussing system architecture"
                fill
                sizes="(max-width: 1023px) 100vw, 440px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </Reveal>

          {/* Right: About, Mission & Vision */}
          <div className="lg:col-span-7 space-y-8">
            <Reveal>
              <SectionHeader
                eyebrow="Our Purpose"
                title="Building the Future"
                highlight="Through Technology."
                description={content.description}
                align="left"
              />
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Reveal delay={0.08}>
                <GlowCard lift className="p-6 h-full space-y-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#1F6FEB] text-white shadow-sm">
                    <Compass className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#1F6FEB]">
                    Our Mission
                  </h3>
                  <p className="text-sm text-[#5F6676] leading-relaxed">
                    {content.mission}
                  </p>
                </GlowCard>
              </Reveal>

              <Reveal delay={0.14}>
                <GlowCard lift className="p-6 h-full space-y-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#7638E8] text-white shadow-sm">
                    <Eye className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#7638E8]">
                    Our Vision
                  </h3>
                  <p className="text-sm text-[#5F6676] leading-relaxed">
                    {content.vision}
                  </p>
                </GlowCard>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Our Values Row */}
        <Reveal delay={0.16} className="mt-14">
          <GlowCard className="p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#DCE9FC] text-[#1F6FEB]">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-extrabold tracking-tight text-[#11182C]">
                Our Values
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {content.values.map((val, idx) => (
                <div
                  key={val.title}
                  className="rounded-xl bg-[#FBFBFE] border border-[#DCE2EE] p-4 space-y-2 hover:border-[#1F6FEB]/45 transition-colors"
                >
                  <span className="font-mono text-xs font-bold text-[#1F6FEB]">
                    0{idx + 1}
                  </span>
                  <h4 className="font-display text-base font-bold text-[#11182C]">
                    {val.title}
                  </h4>
                  <p className="text-xs text-[#5F6676] leading-relaxed">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </GlowCard>
        </Reveal>
      </div>
    </section>
  );
}
