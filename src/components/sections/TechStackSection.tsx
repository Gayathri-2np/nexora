"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { TECHNOLOGIES_DATA, type TechCategory } from "@/data/technologies";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { GlowCard } from "@/components/ui/glow-card";
import { Input } from "@/components/ui/form-controls";
import { cn, slugify } from "@/lib/utils";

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

interface TechApiCategory extends TechCategory {
  items: {
    slug: string;
    name: string;
    role: string;
    shortCode: string;
  }[];
}

interface TechApiResponse {
  ok: boolean;
  data?: {
    categories: TechApiCategory[];
  };
}

const INITIAL_CATEGORIES: TechApiCategory[] = TECHNOLOGIES_DATA.map((cat) => ({
  ...cat,
  items: cat.items.map((item) => ({
    ...item,
    slug: slugify(item.name),
  })),
}));

export function TechStackSection({
  surface = "white",
}: {
  surface?: "white" | "tint";
}) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [categories, setCategories] =
    useState<TechApiCategory[]>(INITIAL_CATEGORIES);
  const [loading, setLoading] = useState(false);

  const isDefault = activeCategory === "all" && searchQuery.trim() === "";

  useEffect(() => {
    if (isDefault) return;

    const controller = new AbortController();
    const params = new URLSearchParams();
    if (activeCategory !== "all") params.set("category", activeCategory);
    if (searchQuery.trim()) params.set("q", searchQuery.trim());

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/technologies?${params.toString()}`, {
          signal: controller.signal,
        });
        if (!res.ok) return;
        const json = (await res.json()) as TechApiResponse;
        if (json.ok && json.data) {
          setCategories(json.data.categories);
        }
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setCategories(
            activeCategory === "all"
              ? INITIAL_CATEGORIES
              : INITIAL_CATEGORIES.filter((c) => c.id === activeCategory)
          );
        }
      } finally {
        setLoading(false);
      }
    }, 180);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [isDefault, activeCategory, searchQuery]);

  const visibleCategories = isDefault ? INITIAL_CATEGORIES : categories;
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
            eyebrow="Technology Stack"
            title="Powered by Modern"
            highlight="Technologies."
            description="Our engineering capabilities span modern frontend frameworks, reliable backend runtimes, structured databases, DevOps tooling, and applied AI."
          />
        </Reveal>

        {/* Interactive Category Filter + Search */}
        <Reveal
          delay={0.08}
          className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div className="flex flex-wrap gap-2.5">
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
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5F6676]" />
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search technologies..."
              aria-label="Search technologies"
              className="pl-10 bg-white"
            />
          </div>
        </Reveal>

        {/* Technology Categories */}
        <div className="mt-10 space-y-6">
          {isLoading ? (
            <p className="text-sm text-[#5F6676] py-6">
              Filtering technology stack...
            </p>
          ) : visibleCategories.length === 0 ? (
            <GlowCard className="p-8 text-center space-y-2">
              <p className="font-display text-base font-bold text-[#11182C]">
                No technologies match your filter.
              </p>
              <p className="text-sm text-[#5F6676]">
                Try a different keyword or reset the category filter.
              </p>
            </GlowCard>
          ) : (
            visibleCategories.map((category) => (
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
                        <Link
                          href={`/technologies/${category.id}`}
                          className="hover:text-[#1F6FEB] transition-colors inline-flex items-center gap-1.5"
                        >
                          <span>{category.category}</span>
                          <ArrowRight className="w-4 h-4 opacity-60" />
                        </Link>
                      </h3>
                      <p className="text-sm text-[#5F6676] mt-1">
                        {category.subtitle}
                      </p>
                    </div>
                    <Link
                      href={`/technologies/${category.id}`}
                      className="font-mono text-xs font-semibold text-[#5F6676] hover:text-[#1F6FEB] uppercase tracking-wider transition-colors"
                    >
                      {category.items.length} Capabilities →
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {category.items.map((tech) => (
                      <Link
                        key={tech.slug}
                        href={`/technologies/${tech.slug}`}
                        className="group rounded-xl bg-[#FBFBFE] border border-[#DCE2EE] hover:border-[#1F6FEB]/45 hover:bg-white p-4 flex items-center gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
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
                          <h4 className="font-display text-sm font-bold text-[#11182C] group-hover:text-[#1F6FEB] transition-colors">
                            {tech.name}
                          </h4>
                          <p className="text-xs text-[#5F6676] truncate">
                            {tech.role}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </GlowCard>
              </Reveal>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
