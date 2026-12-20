"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe,
  AppWindow,
  GraduationCap,
  Building2,
  Bot,
  Workflow,
  ArrowRight,
  X,
  CheckCircle2,
} from "lucide-react";
import { SOLUTIONS_DATA, type SolutionItem } from "@/data/solutions";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { buttonVariants } from "@/components/ui/button";
import { GlowCard } from "@/components/ui/glow-card";
import { cn } from "@/lib/utils";

const ICON_MAP = {
  Globe,
  AppWindow,
  GraduationCap,
  Building2,
  Bot,
  Workflow,
};

const ACCENT_ICON: Record<SolutionItem["accent"], string> = {
  cyan: "bg-[#DCE9FC] text-[#1F6FEB]",
  blue: "bg-[#E0EAFF] text-[#2563EB]",
  purple: "bg-[#EFE8FD] text-[#7638E8]",
};

export function SolutionsSection({
  expandable = true,
  surface = "tint",
  items = SOLUTIONS_DATA,
}: {
  expandable?: boolean;
  surface?: "white" | "tint";
  items?: SolutionItem[];
}) {
  const [selectedSolution, setSelectedSolution] = useState<SolutionItem | null>(
    null
  );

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
            eyebrow="Our Solutions"
            title="Solutions Engineered for"
            highlight="Real Operations."
            description="Purpose-built digital products designed for scalability, modern UX, and seamless workflow automation."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((solution, idx) => {
            const Icon = ICON_MAP[solution.icon];
            const iconStyle = ACCENT_ICON[solution.accent];

            return (
              <Reveal key={solution.id} delay={idx * 0.05}>
                <GlowCard
                  lift
                  className="group h-full p-6 flex flex-col justify-between overflow-hidden"
                >
                  <div className="space-y-4">
                    {/* Solution Image */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#DCE2EE] bg-[#EFF3FA]">
                      <Image
                        src={solution.image}
                        alt={`${solution.title} — NEXORA solution`}
                        fill
                        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 350px"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "h-10 w-10 rounded-full flex items-center justify-center shrink-0",
                          iconStyle
                        )}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#11182C]">
                        {solution.title}
                      </h3>
                    </div>

                    <p className="text-sm text-[#5F6676] leading-relaxed">
                      {solution.shortDescription}
                    </p>

                    {!expandable && (
                      <ul className="space-y-1.5 pt-2">
                        {solution.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-center gap-2 text-xs text-[#2A3348]"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#1F6FEB] shrink-0" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#DCE2EE] flex items-center justify-between gap-3">
                    {expandable ? (
                      <>
                        <button
                          type="button"
                          suppressHydrationWarning
                          onClick={() => setSelectedSolution(solution)}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F6FEB] hover:text-[#195CC6] transition-colors cursor-pointer"
                        >
                          <span>Quick View</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </button>
                        <Link
                          href={`/solutions/${solution.id}`}
                          className="text-xs font-semibold text-[#5F6676] hover:text-[#1F6FEB] transition-colors"
                        >
                          Full Page
                        </Link>
                      </>
                    ) : (
                      <>
                        <Link
                          href={`/solutions/${solution.id}`}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F6FEB] hover:text-[#195CC6] transition-colors"
                        >
                          <span>View Solution</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                        <Link
                          href={`/contact?service=${encodeURIComponent(solution.title)}`}
                          className="text-xs font-semibold text-[#5F6676] hover:text-[#1F6FEB] transition-colors"
                        >
                          Request
                        </Link>
                      </>
                    )}
                  </div>
                </GlowCard>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Solution Detail Modal */}
      <AnimatePresence>
        {selectedSolution && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedSolution(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0F1E]/60 backdrop-blur-sm p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedSolution.title}
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-white border border-[#DCE2EE] p-6 sm:p-8 space-y-5 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1F6FEB] mb-1">
                    NEXORA Solution Blueprint
                  </p>
                  <h3 className="font-display text-2xl font-extrabold text-[#11182C]">
                    {selectedSolution.title}
                  </h3>
                </div>
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setSelectedSolution(null)}
                  aria-label="Close solution details"
                  className="rounded-full border border-[#DCE2EE] p-2 text-[#5F6676] hover:text-[#11182C] hover:border-[#1F6FEB] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm sm:text-base text-[#5F6676] leading-relaxed">
                {selectedSolution.fullDescription}
              </p>

              <div className="space-y-2.5">
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#5F6676]">
                  Included Engineering Capabilities
                </p>
                <ul className="space-y-2">
                  {selectedSolution.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-center gap-2.5 text-sm text-[#11182C]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#1F6FEB] shrink-0" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#DCE2EE] flex flex-col sm:flex-row gap-3 justify-end">
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setSelectedSolution(null)}
                  className={cn(buttonVariants({ variant: "outline", size: "default" }))}
                >
                  Close
                </button>
                <Link
                  href={`/solutions/${selectedSolution.id}`}
                  onClick={() => setSelectedSolution(null)}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "default" }),
                    "w-full sm:w-auto"
                  )}
                >
                  <span>Full Details</span>
                </Link>
                <Link
                  href={`/contact?service=${encodeURIComponent(selectedSolution.title)}`}
                  onClick={() => setSelectedSolution(null)}
                  className={cn(
                    buttonVariants({ variant: "gradient", size: "default" }),
                    "w-full sm:w-auto"
                  )}
                >
                  <span>Start This Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
