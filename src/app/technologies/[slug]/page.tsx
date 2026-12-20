import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Layers,
} from "lucide-react";
import {
  getAllTechnologyRouteSlugs,
  resolveTechnologyRoute,
} from "@/lib/backend/store";
import { PageHero, SectionHeader } from "@/components/ui/section-header";
import { PageShell, Reveal } from "@/components/ui/motion";
import { Badge } from "@/components/ui/badge";
import { GlowCard } from "@/components/ui/glow-card";
import { buttonVariants } from "@/components/ui/button";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { cn } from "@/lib/utils";

const ACCENT_CODE = {
  cyan: "bg-[#DCE9FC] text-[#1E488F] border-[#1F6FEB]/20",
  blue: "bg-[#E0EAFF] text-[#1D4ED8] border-[#2563EB]/20",
  purple: "bg-[#EFE8FD] text-[#5B21B6] border-[#7638E8]/20",
} as const;

export async function generateStaticParams() {
  return getAllTechnologyRouteSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resolved = resolveTechnologyRoute(decodeURIComponent(slug));

  if (!resolved) {
    return { title: "Technology Not Found" };
  }

  if (resolved.kind === "category") {
    return {
      title: `${resolved.category.category} Technologies`,
      description: resolved.category.subtitle,
    };
  }

  return {
    title: `${resolved.technology.name} — ${resolved.technology.categoryName}`,
    description: `${resolved.technology.name}: ${resolved.technology.role}. Part of NEXORA's ${resolved.technology.categoryName} stack.`,
  };
}

export default async function TechnologyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resolved = resolveTechnologyRoute(decodeURIComponent(slug));

  if (!resolved) {
    notFound();
  }

  const isCategory = resolved.kind === "category";
  const accent = isCategory
    ? resolved.category.accent
    : resolved.technology.accent;

  return (
    <PageShell>
      <PageHero
        eyebrow={
          isCategory
            ? "Technology Category"
            : `${resolved.technology.categoryName} Capability`
        }
        title={isCategory ? resolved.category.category : resolved.technology.name}
        highlight={isCategory ? "Stack." : "at NEXORA."}
        description={
          isCategory
            ? resolved.category.subtitle
            : resolved.technology.role
        }
      />

      <section className="bg-[#EFF3FA] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/technologies"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F6FEB] hover:text-[#195CC6] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Technologies</span>
            </Link>

            {!isCategory && (
              <Link
                href={`/technologies/${resolved.technology.categoryId}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#2A3348] hover:text-[#1F6FEB] transition-colors"
              >
                <span>Browse {resolved.technology.categoryName}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>

          {isCategory ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {resolved.category.items.map((tech, idx) => (
                <Reveal key={tech.slug} delay={idx * 0.05}>
                  <Link
                    href={`/technologies/${tech.slug}`}
                    className="block h-full group"
                  >
                    <GlowCard
                      lift
                      className="p-6 h-full flex items-start gap-4 transition-colors group-hover:border-[#1F6FEB]/50"
                    >
                      <div
                        className={cn(
                          "h-12 min-w-13 px-2.5 rounded-xl flex items-center justify-center font-mono text-xs font-bold shrink-0 border",
                          ACCENT_CODE[accent]
                        )}
                      >
                        {tech.shortCode}
                      </div>
                      <div className="min-w-0 space-y-1">
                        <h2 className="font-display text-base font-bold text-[#11182C] group-hover:text-[#1F6FEB] transition-colors">
                          {tech.name}
                        </h2>
                        <p className="text-xs sm:text-sm text-[#5F6676] leading-relaxed">
                          {tech.role}
                        </p>
                      </div>
                    </GlowCard>
                  </Link>
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal>
              <GlowCard className="p-7 sm:p-10 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                  <div
                    className={cn(
                      "h-16 min-w-20 px-4 rounded-2xl flex items-center justify-center font-mono text-sm font-bold shrink-0 border",
                      ACCENT_CODE[accent]
                    )}
                  >
                    {resolved.technology.shortCode}
                  </div>
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="blue">
                        {resolved.technology.categoryName}
                      </Badge>
                      <span className="font-mono text-xs text-[#5F6676]">
                        /api/technologies/{resolved.technology.slug}
                      </span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#11182C]">
                      {resolved.technology.name}
                    </h2>
                    <p className="text-sm sm:text-base text-[#5F6676] max-w-2xl leading-relaxed">
                      {resolved.technology.role}.{" "}
                      {resolved.technology.categorySubtitle}.
                    </p>
                  </div>
                </div>

                {resolved.siblingTechnologies.length > 0 && (
                  <div className="pt-5 border-t border-[#DCE2EE] space-y-3">
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5F6676]">
                      More in {resolved.technology.categoryName}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {resolved.siblingTechnologies.map((item) => (
                        <Link
                          key={item.slug}
                          href={`/technologies/${item.slug}`}
                          className="rounded-full bg-[#FBFBFE] border border-[#DCE2EE] px-4 py-1.5 text-xs font-semibold text-[#2A3348] hover:border-[#1F6FEB] hover:text-[#1F6FEB] transition-colors"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </GlowCard>
            </Reveal>
          )}
        </div>
      </section>

      {/* Related Projects */}
      {resolved.relatedProjects.length > 0 && (
        <section className="bg-[#FBFBFE] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
            <Reveal>
              <SectionHeader
                eyebrow="Applied Engineering"
                title="Related NEXORA"
                highlight="Projects."
                description="Showcases and architectural blueprints that use this technology layer."
              />
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {resolved.relatedProjects.map((project, idx) => (
                <Reveal key={project.id} delay={idx * 0.06}>
                  <Link
                    href={`/projects/${project.id}`}
                    className="block h-full group"
                  >
                    <GlowCard lift className="h-full overflow-hidden flex flex-col">
                      <div className="p-5 pb-0">
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#DCE2EE] bg-[#EFF3FA]">
                          <Image
                            src={project.image}
                            alt={`${project.title} preview`}
                            fill
                            sizes="(max-width: 767px) 100vw, 520px"
                            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                      </div>
                      <div className="p-5 sm:p-6 space-y-3 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="blue">{project.category}</Badge>
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5F6676]">
                            {project.statusLabel}
                          </span>
                        </div>
                        <h3 className="font-display text-lg font-bold text-[#11182C] group-hover:text-[#1F6FEB] transition-colors flex items-center gap-2">
                          <span>{project.title}</span>
                          <Layers className="w-4 h-4 shrink-0 text-[#1F6FEB]" />
                        </h3>
                        <p className="text-sm text-[#5F6676] leading-relaxed">
                          {project.description}
                        </p>
                      </div>
                    </GlowCard>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Learning Focus Areas */}
      {resolved.relatedLearning.length > 0 && (
        <section
          className={cn(
            "py-16 sm:py-20",
            resolved.relatedProjects.length > 0
              ? "bg-[#EFF3FA]"
              : "bg-[#FBFBFE]"
          )}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
            <Reveal>
              <SectionHeader
                eyebrow="Skill Pathways"
                title="Related Learning"
                highlight="Focus Areas."
                description="Explore how this technology connects to the NextGen Learners ecosystem."
              />
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {resolved.relatedLearning.map((program) => (
                <Link
                  key={program.slug}
                  href={`/learning/${program.slug}`}
                  className="block group"
                >
                  <GlowCard
                    lift
                    className="p-6 h-full flex items-start justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <Badge variant="violet">{program.category}</Badge>
                      <h3 className="font-display text-lg font-bold text-[#11182C] group-hover:text-[#7638E8] transition-colors flex items-center gap-2">
                        <GraduationCap className="w-4 h-4 text-[#7638E8]" />
                        <span>{program.title}</span>
                      </h3>
                      <p className="text-sm text-[#5F6676] leading-relaxed">
                        {program.summary}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#7638E8] shrink-0 mt-1" />
                  </GlowCard>
                </Link>
              ))}
            </div>

            <div>
              <Link
                href="/learning"
                className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
              >
                Explore Learning Hub
              </Link>
            </div>
          </div>
        </section>
      )}

      <CtaBannerSection
        eyebrow="Engineering Stack"
        title="Ready to build with"
        highlight={
          isCategory ? `${resolved.category.category}?` : `${resolved.technology.name}?`
        }
        description="Talk with NEXORA about architecting your next product with dependable, maintainable technologies."
        primaryLabel="Start a Project"
        primaryHref="/contact"
        secondaryLabel="View Projects"
        secondaryHref="/projects"
        surface={
          resolved.relatedLearning.length > 0 &&
          resolved.relatedProjects.length > 0
            ? "white"
            : "tint"
        }
      />
    </PageShell>
  );
}
