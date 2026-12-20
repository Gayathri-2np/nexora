"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Code2,
  ServerCog,
  Sparkles,
  BrainCircuit,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { SERVICES_DATA, type ServiceItem } from "@/data/services";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { GlowCard } from "@/components/ui/glow-card";
import { cn } from "@/lib/utils";

const ICON_MAP = {
  Code2,
  ServerCog,
  Sparkles,
  BrainCircuit,
};

const ACCENT_STYLES: Record<
  ServiceItem["accent"],
  {
    badge: string;
    iconBox: string;
    dot: string;
  }
> = {
  cyan: {
    badge: "text-[#1E488F] border-[#1F6FEB]/20 bg-[#DCE9FC]",
    iconBox: "text-[#1F6FEB] bg-[#EFF3FA] border-[#DCE2EE]",
    dot: "bg-[#1F6FEB]",
  },
  blue: {
    badge: "text-[#1D4ED8] border-[#2563EB]/20 bg-[#E0EAFF]",
    iconBox: "text-[#2563EB] bg-[#EFF3FA] border-[#DCE2EE]",
    dot: "bg-[#2563EB]",
  },
  purple: {
    badge: "text-[#5B21B6] border-[#7638E8]/20 bg-[#EFE8FD]",
    iconBox: "text-[#7638E8] bg-[#F5F0FE] border-[#DCE2EE]",
    dot: "bg-[#7638E8]",
  },
};

export function ServicesSection({
  showDetailed = false,
  surface = "white",
  items = SERVICES_DATA,
}: {
  showDetailed?: boolean;
  surface?: "white" | "tint";
  items?: ServiceItem[];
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
            eyebrow="Our Services"
            title="Technology Services That"
            highlight="Create Impact."
            description="Four dedicated engineering and advisory divisions built to take organizations from concept to resilient software."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {items.map((service, index) => {
            const Icon = ICON_MAP[service.icon];
            const accent = ACCENT_STYLES[service.accent];

            return (
              <Reveal key={service.id} delay={index * 0.08}>
                <GlowCard
                  id={service.id}
                  lift
                  className="group h-full p-6 sm:p-8 flex flex-col justify-between overflow-hidden"
                >
                  <div className="space-y-5">
                    {/* Inset 3:2 Service Photograph */}
                    <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl border border-[#DCE2EE] bg-[#EFF3FA]">
                      <Image
                        src={service.image}
                        alt={`${service.title} — NEXORA service`}
                        fill
                        sizes="(max-width: 767px) 100vw, 520px"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] font-semibold tracking-wider uppercase",
                          accent.badge
                        )}
                      >
                        {service.code}
                      </span>
                      <div
                        className={cn(
                          "h-10 w-10 rounded-full border flex items-center justify-center transition-transform duration-300 group-hover:scale-105",
                          accent.iconBox
                        )}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#11182C] tracking-tight">
                        {service.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#5F6676] leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#DCE2EE]">
                      <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#5F6676] mb-3">
                        Core Activities
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {service.activities.map((activity) => (
                          <li
                            key={activity}
                            className="flex items-center gap-2 text-sm text-[#2A3348]"
                          >
                            <span
                              className={cn(
                                "h-1.5 w-1.5 rounded-full shrink-0",
                                accent.dot
                              )}
                            />
                            <span>{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {showDetailed && (
                      <div className="pt-3 border-t border-[#DCE2EE]">
                        <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#5F6676] mb-3">
                          Key Deliverables
                        </p>
                        <ul className="space-y-2">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-[#5F6676]"
                            >
                              <Check className="w-4 h-4 text-[#1F6FEB] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#DCE2EE] flex flex-wrap items-center justify-between gap-3">
                    <Link
                      href={`/services/${service.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#11182C] hover:text-[#1F6FEB] transition-colors"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F6FEB] hover:text-[#195CC6] transition-colors"
                    >
                      <span>Discuss {service.title}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </GlowCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
