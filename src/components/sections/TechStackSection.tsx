"use client";

import React, { useState } from "react";
import { TECHNOLOGIES_DATA, type TechCategory } from "@/data/technologies";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { GlowCard } from "@/components/ui/glow-card";
import { cn } from "@/lib/utils";

const ACCENT_DOT: Record<TechCategory["accent"], string> = {
  cyan: "bg-[#1F6FEB]",
  blue: "bg-[#2563EB]",
  purple: "bg-[#7638E8]",
};

const ACCENT_CODE: Record<TechCategory["accent"], string> = {
  cyan: "bg-[#DCE9FC] text-[#1E488F] border-[#1F6FEB]/20",
  blue: "bg-[#E0EAFF] text-[#1D4ED8] border-[#2563EB]/20",
  purple: "bg-[#EFE8FD] text-[#5B21B6] border-[#7638E8]/20",
};

export function TechStackSection({
  surface = "white",
}: {
  surface?: "white" | "tint";
}) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const visibleCategories =
    activeCategory === "all"
      ? TECHNOLOGIES_DATA
      : TECHNOLOGIES_DATA.filter((c) => c.id === activeCategory);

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
            eyebrow="Technology Stack"
            title="Powered by Modern"
            highlight="Technologies."
            description="Our engineering capabilities span modern frontend frameworks, reliable backend runtimes, structured databases, DevOps tooling, and applied AI."
          />
        </Reveal>

        {/* Interactive Category Filter */}
        <Reveal delay={0.08} className="mt-8 flex flex-wrap gap-2.5">
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => setActiveCategory("all")}
            className={cn(
              "rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer border",
              activeCategory === "all"
                ? "bg-[#1F6FEB] text-white border-[#1F6FEB] shadow-sm"
                : "bg-white text-[#2A3348] border-[#DCE2EE] hover:border-[#1F6FEB] hover:text-[#1F6FEB]"
            )}
          >
            All Categories
          </button>
          {TECHNOLOGIES_DATA.map((cat) => (
            <button
              key={cat.id}
              type="button"
              suppressHydrationWarning
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer border",
                activeCategory === cat.id
                  ? "bg-[#1F6FEB] text-white border-[#1F6FEB] shadow-sm"
                  : "bg-white text-[#2A3348] border-[#DCE2EE] hover:border-[#1F6FEB] hover:text-[#1F6FEB]"
              )}
            >
              {cat.category}
            </button>
          ))}
        </Reveal>

        {/* Technology Categories */}
        <div className="mt-10 space-y-6">
          {visibleCategories.map((category) => (
            <Reveal key={category.id}>
              <GlowCard className="p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#DCE2EE] pb-4">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#11182C] flex items-center gap-2.5">
                      <span
                        className={cn(
                          "h-2.5 w-2.5 rounded-full",
                          ACCENT_DOT[category.accent]
                        )}
                      />
                      <span>{category.category}</span>
                    </h3>
                    <p className="text-sm text-[#5F6676] mt-1">
                      {category.subtitle}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#5F6676] uppercase tracking-wider">
                    {category.items.length} Capabilities
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {category.items.map((tech) => (
                    <div
                      key={tech.name}
                      className="rounded-xl bg-[#FBFBFE] border border-[#DCE2EE] hover:border-[#1F6FEB]/45 hover:bg-white p-4 flex items-center gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
                    >
                      <div
                        className={cn(
                          "h-11 min-w-12 px-2.5 rounded-xl flex items-center justify-center font-mono text-[11px] font-bold shrink-0 border",
                          ACCENT_CODE[category.accent]
                        )}
                      >
                        {tech.shortCode}
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-display text-sm font-bold text-[#11182C]">
                          {tech.name}
                        </h4>
                        <p className="text-xs text-[#5F6676] truncate">
                          {tech.role}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
