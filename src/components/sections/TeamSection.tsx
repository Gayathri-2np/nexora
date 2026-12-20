"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TEAM_DATA, type TeamMember } from "@/data/team";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { GlowCard } from "@/components/ui/glow-card";
import { cn } from "@/lib/utils";

const ACCENT_MAP: Record<
  TeamMember["accent"],
  {
    text: string;
    ring: string;
  }
> = {
  cyan: {
    text: "text-[#1F6FEB]",
    ring: "border-[#DCE2EE] group-hover:border-[#1F6FEB]/40",
  },
  blue: {
    text: "text-[#2563EB]",
    ring: "border-[#DCE2EE] group-hover:border-[#2563EB]/40",
  },
  purple: {
    text: "text-[#7638E8]",
    ring: "border-[#DCE2EE] group-hover:border-[#7638E8]/40",
  },
};

export function TeamSection({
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
            eyebrow="Our Team"
            title="Leadership Driving"
            highlight="NEXORA."
            description="Guiding NEXORA's engineering vision, software innovation, and academic technology ecosystem."
          />
        </Reveal>

        {/* Three portrait cards in a clean responsive row */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TEAM_DATA.map((member, idx) => {
            const style = ACCENT_MAP[member.accent];
            return (
              <Reveal key={member.id} delay={idx * 0.08}>
                <Link href={`/team/${member.id}`} className="block group h-full">
                  <GlowCard
                    lift
                    className="p-5 sm:p-6 text-center overflow-hidden h-full"
                  >
                    <div className="flex flex-col items-center">
                      <div
                        className={cn(
                          "relative w-full aspect-[4/5] rounded-2xl border overflow-hidden bg-[#EFF3FA] transition-colors duration-300",
                          style.ring
                        )}
                      >
                        {member.photo ? (
                          <Image
                            src={member.photo}
                            alt={`${member.name} — ${member.designation}`}
                            fill
                            sizes="(max-width: 767px) 100vw, (max-width: 1279px) 33vw, 350px"
                            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />
                        ) : (
                          <span className="flex h-full w-full items-center justify-center font-display text-4xl font-extrabold text-[#1F6FEB]">
                            {member.initials}
                          </span>
                        )}
                      </div>

                      <div className="mt-5 space-y-1">
                        <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#11182C] group-hover:text-[#1F6FEB] transition-colors">
                          {member.name}
                        </h3>
                        <p
                          className={cn(
                            "text-xs sm:text-sm font-semibold uppercase tracking-wider",
                            style.text
                          )}
                        >
                          {member.designation}
                        </p>
                      </div>

                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#5F6676] group-hover:text-[#1F6FEB] transition-colors">
                        <span>View Profile</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </GlowCard>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
