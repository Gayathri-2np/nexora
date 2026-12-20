"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { HeroContent } from "@/lib/backend/types";

const DEFAULT_HERO: HeroContent = {
  badge: "NEXORA — Software & AI Engineering",
  titlePrefix: "Engineering Tomorrow's",
  titleHighlight: "Digital World.",
  description:
    "We transform ideas into powerful digital experiences through innovative software development, intelligent technology solutions and future-ready engineering.",
  primaryCta: {
    label: "Explore Our Services",
    href: "/services",
  },
  secondaryCta: {
    label: "Start a Project",
    href: "/contact",
  },
  image: "/images/hero-engineering.jpg",
  imageAlt: "NEXORA software engineering workstation with modern code editor",
};

export function HeroSection({
  content = DEFAULT_HERO,
}: {
  content?: HeroContent;
}) {
  return (
    <section className="relative overflow-hidden bg-[#FBFBFE] py-14 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute -top-28 -left-24 h-80 w-80 rounded-full bg-[#1F6FEB]/8 blur-[110px]" />
      <div className="pointer-events-none absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-[#7638E8]/8 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Left Column: Brand Messaging & CTAs */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <Badge
                variant="blue"
                className="uppercase tracking-[0.1em] text-[11px] font-bold px-4 py-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{content.badge}</span>
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#11182C] leading-[1.1]"
            >
              {content.titlePrefix}{" "}
              <span className="brand-gradient-text">{content.titleHighlight}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="text-base sm:text-lg text-[#5F6676] max-w-xl leading-relaxed"
            >
              {content.description}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2"
            >
              <Link
                href={content.primaryCta.href}
                className={cn(
                  buttonVariants({ variant: "primary", size: "lg" }),
                  "w-full sm:w-auto"
                )}
              >
                <span>{content.primaryCta.label}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={content.secondaryCta.href}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "w-full sm:w-auto"
                )}
              >
                <span>{content.secondaryCta.label}</span>
              </Link>
            </motion.div>
          </div>

          {/* Right Column: High-Resolution Technology Hero Photograph */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#DCE2EE] bg-white shadow-[0_24px_48px_-20px_rgba(17,24,44,0.28)] group">
              <Image
                src={content.image}
                alt={content.imageAlt}
                fill
                preload
                sizes="(max-width: 1023px) 100vw, 540px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
