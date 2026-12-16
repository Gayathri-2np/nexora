"use client";

import React from "react";
import {
  Target,
  Cpu,
  Layers,
  Sparkles,
  ShieldCheck,
  Headset,
} from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "@/data/site";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { GlowCard } from "@/components/ui/glow-card";
import { cn } from "@/lib/utils";

const ICON_MAP = {
  Target,
  Cpu,
  Layers,
  Sparkles,
  ShieldCheck,
  Headset,
};

export function WhyChooseSection({
  surface = "white",
}: {
  surface?: "white" | "tint";
}) {
  return (
    <section
      className={cn(
        "relative py-16 sm:py-24",
        surface === "tint" ? "bg-[#EFF3FA]" : "bg-[#FBFBFE]"
      )}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Why Choose NEXORA"
            title="Why Businesses Choose"
            highlight="NEXORA."
            description="Built on disciplined software engineering, transparent collaboration, and future-ready technology architecture."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <Reveal key={item.title} delay={idx * 0.06}>
                <GlowCard lift className="p-7 h-full flex flex-col items-start space-y-4">
                  <div className="h-12 w-12 rounded-full bg-[#1F6FEB] text-white flex items-center justify-center shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#11182C]">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#5F6676] leading-relaxed">
                    {item.description}
                  </p>
                </GlowCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
