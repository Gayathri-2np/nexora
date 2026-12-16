"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Eye, X, Layers } from "lucide-react";
import {
  PROJECTS_DATA,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { GlowCard } from "@/components/ui/glow-card";
import { cn } from "@/lib/utils";

export function ProjectsSection({
  surface = "tint",
}: {
  surface?: "white" | "tint";
}) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === selectedCategory);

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
            eyebrow="Portfolio & Showcases"
            title="Turning Ideas Into"
            highlight="Digital Reality."
            description="Explore NEXORA's engineering showcases, solution blueprints, and associated digital platforms across web, software, and AI."
          />
        </Reveal>

        {/* Category Filter Tabs */}
        <Reveal delay={0.08} className="mt-8 flex flex-wrap gap-2.5">
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              suppressHydrationWarning
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer border",
                selectedCategory === category
                  ? "bg-[#1F6FEB] text-white border-[#1F6FEB] shadow-sm"
                  : "bg-white text-[#2A3348] border-[#DCE2EE] hover:border-[#1F6FEB] hover:text-[#1F6FEB]"
              )}
            >
              {category}
            </button>
          ))}
        </Reveal>

        {/* Portfolio Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.22 }}
              >
                <GlowCard
                  lift
                  className="group h-full overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* Project Screenshot / UI Showcase */}
                    <div className="p-5 sm:p-6 pb-0">
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#DCE2EE] bg-[#EFF3FA]">
                        <Image
                          src={project.image}
                          alt={`${project.title} preview`}
                          fill
                          sizes="(max-width: 767px) 100vw, 520px"
                          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 sm:p-6 space-y-4">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <Badge variant="blue">{project.category}</Badge>
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5F6676]">
                          {project.statusLabel}
                        </span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#11182C] group-hover:text-[#1F6FEB] transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-sm text-[#5F6676] leading-relaxed">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full bg-[#EFF3FA] border border-[#DCE2EE] px-3 py-1 font-mono text-[11px] font-medium text-[#2A3348]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action Footer */}
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-4 border-t border-[#DCE2EE] flex flex-wrap items-center justify-between gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveProject(project)}
                    >
                      <Eye className="w-4 h-4" />
                      <span>View Project</span>
                    </Button>

                    {project.externalUrl && (
                      <a
                        href={project.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F6FEB] hover:text-[#195CC6] transition-colors"
                      >
                        <span>Visit Platform</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </GlowCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Architecture Preview Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0F1E]/65 backdrop-blur-sm p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={activeProject.title}
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl bg-white border border-[#DCE2EE] overflow-hidden shadow-2xl"
            >
              <div className="relative aspect-[16/9] w-full bg-[#EFF3FA] border-b border-[#DCE2EE]">
                <Image
                  src={activeProject.image}
                  alt={`${activeProject.title} detailed view`}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover object-top"
                />
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project preview"
                  className="absolute top-3 right-3 rounded-full bg-white/90 border border-[#DCE2EE] p-2 text-[#11182C] hover:border-[#1F6FEB] hover:text-[#1F6FEB] cursor-pointer shadow-sm"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="blue">{activeProject.category}</Badge>
                  <Badge variant="violet">{activeProject.statusLabel}</Badge>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-extrabold text-[#11182C]">
                    {activeProject.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#5F6676] leading-relaxed">
                    {activeProject.description}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#EFF3FA] border border-[#DCE2EE] p-4 space-y-1.5">
                  <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#1F6FEB]">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Architecture Summary</span>
                  </p>
                  <p className="text-sm text-[#2A3348] leading-relaxed">
                    {activeProject.architectureSummary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[#FBFBFE] border border-[#DCE2EE] px-3 py-1 font-mono text-xs text-[#2A3348]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-[#DCE2EE] flex flex-wrap justify-between items-center gap-3">
                  {activeProject.externalUrl ? (
                    <a
                      href={activeProject.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F6FEB] hover:underline"
                    >
                      <span>Open Official Platform</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <span className="text-xs text-[#5F6676]">
                      NEXORA Architectural Concept Preview
                    </span>
                  )}

                  <Link
                    href={`/contact?service=${encodeURIComponent(activeProject.category)}`}
                    onClick={() => setActiveProject(null)}
                    className={cn(buttonVariants({ variant: "gradient", size: "sm" }))}
                  >
                    Request Similar Build
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
