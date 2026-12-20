"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, GraduationCap, Search } from "lucide-react";
import type {
  LearningCategory,
  LearningProgram,
} from "@/data/learning";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { GlowCard } from "@/components/ui/glow-card";
import { Input } from "@/components/ui/form-controls";
import { cn } from "@/lib/utils";

interface LearningApiResponse {
  ok: boolean;
  data?: {
    programs: LearningProgram[];
  };
}

export function LearningProgramsSection({
  initialCategories,
  initialPrograms,
  surface = "white",
}: {
  initialCategories: LearningCategory[];
  initialPrograms: LearningProgram[];
  surface?: "white" | "tint";
}) {
  const [selectedCategory, setSelectedCategory] =
    useState<LearningCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [programs, setPrograms] = useState<LearningProgram[]>(initialPrograms);
  const [loading, setLoading] = useState(false);

  const isDefault = selectedCategory === "All" && searchQuery.trim() === "";

  useEffect(() => {
    if (isDefault) return;

    const controller = new AbortController();
    const params = new URLSearchParams();
    if (selectedCategory !== "All") {
      params.set("category", selectedCategory);
    }
    if (searchQuery.trim()) {
      params.set("q", searchQuery.trim());
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/learning?${params.toString()}`, {
          signal: controller.signal,
        });
        if (!res.ok) return;
        const json = (await res.json()) as LearningApiResponse;
        if (json.ok && json.data) {
          setPrograms(json.data.programs);
        }
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setPrograms(initialPrograms);
        }
      } finally {
        setLoading(false);
      }
    }, 180);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [isDefault, selectedCategory, searchQuery, initialPrograms]);

  const visiblePrograms = isDefault ? initialPrograms : programs;
  const isLoading = !isDefault && loading;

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
            eyebrow="Focus Areas"
            title="Structured Learning"
            highlight="Pathways."
            description="Browse the four verified NextGen Learners focus areas and open any pathway for connected technologies and NEXORA showcases."
          />
        </Reveal>

        <Reveal
          delay={0.08}
          className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div className="flex flex-wrap gap-2.5">
            {initialCategories.map((category) => (
              <button
                key={category}
                type="button"
                suppressHydrationWarning
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer border",
                  selectedCategory === category
                    ? "bg-[#7638E8] text-white border-[#7638E8] shadow-sm"
                    : "bg-white text-[#2A3348] border-[#DCE2EE] hover:border-[#7638E8] hover:text-[#7638E8]"
                )}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5F6676]" />
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search learning areas..."
              aria-label="Search learning focus areas"
              className="pl-10 bg-white"
            />
          </div>
        </Reveal>

        <div className="mt-10">
          {isLoading ? (
            <p className="text-sm text-[#5F6676] py-8">
              Filtering learning pathways...
            </p>
          ) : visiblePrograms.length === 0 ? (
            <GlowCard className="p-8 text-center space-y-2">
              <p className="font-display text-base font-bold text-[#11182C]">
                No learning focus areas match your filter.
              </p>
              <p className="text-sm text-[#5F6676]">
                Try clearing your search term or selecting All categories.
              </p>
            </GlowCard>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {visiblePrograms.map((program, idx) => (
                <Reveal key={program.slug} delay={idx * 0.06}>
                  <Link
                    href={`/learning/${program.slug}`}
                    className="block h-full group"
                  >
                    <GlowCard
                      lift
                      className="p-6 sm:p-8 h-full flex flex-col justify-between gap-6"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-3">
                          <Badge variant="violet">{program.category}</Badge>
                          <div className="h-10 w-10 rounded-full bg-[#EFE8FD] text-[#7638E8] flex items-center justify-center shrink-0">
                            <GraduationCap className="w-5 h-5" />
                          </div>
                        </div>

                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#11182C] group-hover:text-[#7638E8] transition-colors">
                          {program.title}
                        </h3>

                        <p className="text-sm text-[#5F6676] leading-relaxed">
                          {program.summary}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {program.relatedTechnologies.slice(0, 5).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full bg-[#EFF3FA] border border-[#DCE2EE] px-3 py-1 font-mono text-[11px] font-medium text-[#2A3348]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#DCE2EE] flex items-center justify-between text-sm font-semibold text-[#7638E8]">
                        <span>View Pathway Details</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </GlowCard>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
