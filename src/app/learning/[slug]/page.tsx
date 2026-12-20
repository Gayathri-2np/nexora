import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Layers,
} from "lucide-react";
import {
  getLearningProgramBySlug,
  getLearningPrograms,
  getRelatedProjectsForLearning,
  getRelatedTechnologiesForLearning,
} from "@/lib/backend/store";
import { PageHero, SectionHeader } from "@/components/ui/section-header";
import { PageShell, Reveal } from "@/components/ui/motion";
import { Badge } from "@/components/ui/badge";
import { GlowCard } from "@/components/ui/glow-card";
import { buttonVariants } from "@/components/ui/button";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { cn } from "@/lib/utils";

export async function generateStaticParams() {
  return getLearningPrograms().map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const program = getLearningProgramBySlug(decodeURIComponent(slug));

  if (!program) {
    return { title: "Learning Program Not Found" };
  }

  return {
    title: `${program.title} — Learning`,
    description: program.summary,
  };
}

export default async function LearningProgramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = getLearningProgramBySlug(decodeURIComponent(slug));

  if (!program) {
    notFound();
  }

  const relatedTechnologies = getRelatedTechnologiesForLearning(program);
  const relatedProjects = getRelatedProjectsForLearning(program);
  const otherPrograms = getLearningPrograms().filter(
    (p) => p.slug !== program.slug
  );

  return (
    <PageShell>
      <PageHero
        eyebrow={`${program.platformLabel} • ${program.category}`}
        title={program.title}
        description={program.summary}
      />

      <section className="bg-[#EFF3FA] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/learning"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F6FEB] hover:text-[#195CC6] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Learning Focus Areas</span>
            </Link>

            <span className="font-mono text-xs text-[#5F6676]">
              /api/learning/{program.slug}
            </span>
          </div>

          <Reveal>
            <GlowCard className="p-6 sm:p-10 space-y-7">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="violet">{program.category}</Badge>
                  <Badge variant="blue">{program.platformLabel}</Badge>
                </div>
                <p className="text-sm sm:text-base text-[#2A3348] leading-relaxed max-w-3xl">
                  {program.description}
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5F6676]">
                  Key Focus Areas
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {program.focusAreas.map((area) => (
                    <div
                      key={area}
                      className="rounded-xl bg-[#FBFBFE] border border-[#DCE2EE] p-4 flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#7638E8] shrink-0 mt-0.5" />
                      <span className="text-sm text-[#11182C] font-medium">
                        {area}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {relatedTechnologies.length > 0 && (
                <div className="pt-5 border-t border-[#DCE2EE] space-y-3">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5F6676]">
                    Connected Technologies
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {relatedTechnologies.map((tech) => (
                      <Link
                        key={tech.slug}
                        href={`/technologies/${tech.slug}`}
                        className="rounded-full bg-[#EFF3FA] border border-[#DCE2EE] px-3.5 py-1.5 font-mono text-xs font-medium text-[#2A3348] hover:border-[#1F6FEB] hover:text-[#1F6FEB] transition-colors"
                      >
                        {tech.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-[#DCE2EE] flex flex-wrap gap-3 items-center">
                <a
                  href={program.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "gradient", size: "lg" })
                  )}
                >
                  <span>Explore on NextGen Learners</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" })
                  )}
                >
                  Enquire About Workshops
                </Link>
              </div>
            </GlowCard>
          </Reveal>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section className="bg-[#FBFBFE] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
            <Reveal>
              <SectionHeader
                eyebrow="In Practice"
                title="Related NEXORA"
                highlight="Showcases."
              />
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.id}`}
                  className="block group h-full"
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
                    <div className="p-5 sm:p-6 space-y-2.5 flex-1">
                      <Badge variant="blue">{project.category}</Badge>
                      <h3 className="font-display text-lg font-bold text-[#11182C] group-hover:text-[#1F6FEB] transition-colors flex items-center gap-2">
                        <span>{project.title}</span>
                        <Layers className="w-4 h-4 text-[#1F6FEB]" />
                      </h3>
                      <p className="text-sm text-[#5F6676] leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </GlowCard>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {otherPrograms.length > 0 && (
        <section className="bg-[#EFF3FA] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
            <Reveal>
              <SectionHeader
                eyebrow="Keep Exploring"
                title="Other Learning"
                highlight="Focus Areas."
              />
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {otherPrograms.map((item) => (
                <Link
                  key={item.slug}
                  href={`/learning/${item.slug}`}
                  className="block group h-full"
                >
                  <GlowCard lift className="p-6 h-full space-y-2.5">
                    <Badge variant="violet">{item.category}</Badge>
                    <h3 className="font-display text-base font-bold text-[#11182C] group-hover:text-[#7638E8] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5F6676] leading-relaxed">
                      {item.summary}
                    </p>
                  </GlowCard>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBannerSection
        eyebrow="Learning Ecosystem"
        title="Ready to take the"
        highlight="next step?"
        description="Visit NextGen Learners to explore programs, or reach out to NEXORA for institutional workshops and software collaboration."
        primaryLabel="Explore Technologies"
        primaryHref="/technologies"
        secondaryLabel="Contact NEXORA"
        secondaryHref="/contact"
        surface="white"
      />
    </PageShell>
  );
}
