"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/site";
import { Reveal } from "@/components/ui/motion";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CompanyIntroSection({
  surface = "tint",
  heading = ABOUT_CONTENT.introHeading,
  description = ABOUT_CONTENT.introDescription,
  highlights = ABOUT_CONTENT.introHighlights,
}: {
  surface?: "white" | "tint";
  heading?: string;
  description?: string;
  highlights?: string[];
}) {
  return (
    <section
      className={cn(
        "relative py-16 sm:py-24",
        surface === "tint" ? "bg-[#EFF3FA]" : "bg-[#FBFBFE]"
      )}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Left Side: Company Collaboration Image */}
          <Reveal>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#DCE2EE] bg-white shadow-[0_22px_44px_-20px_rgba(17,24,44,0.24)] group">
              <Image
                src="/images/about-collaboration.jpg"
                alt="NEXORA software engineers collaborating around laptops"
                fill
                sizes="(max-width: 1023px) 100vw, 540px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </Reveal>

          {/* Right Side: Narrative & Highlights */}
          <Reveal delay={0.1} className="space-y-6">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#1F6FEB]">
              About NEXORA
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#11182C] leading-[1.12]">
              {heading}
            </h2>
            <p className="text-base sm:text-lg text-[#5F6676] leading-relaxed">
              {description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {highlights.map((highlight) => (
                <div
                  key={highlight}
                  className="flex items-center gap-2.5 rounded-xl bg-white border border-[#DCE2EE] px-4 py-3 text-sm font-semibold text-[#11182C] shadow-xs"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#1F6FEB] shrink-0" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className={cn(buttonVariants({ variant: "outline", size: "default" }))}
              >
                <span>About NEXORA</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
