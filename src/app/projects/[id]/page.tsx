import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  GraduationCap,
  Layers,
} from "lucide-react";
import {
  getProjectById,
  getProjects,
  getRelatedLearningForProject,
  getRelatedTechnologiesForProject,
} from "@/lib/backend/store";
import { PageHero, SectionHeader } from "@/components/ui/section-header";
import { PageShell, Reveal } from "@/components/ui/motion";
import { Badge } from "@/components/ui/badge";
import { GlowCard } from "@/components/ui/glow-card";
import { buttonVariants } from "@/components/ui/button";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { cn } from "@/lib/utils";

export async function generateStaticParams() {
  return getProjects().map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = getProjectById(decodeURIComponent(id));

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getProjectById(decodeURIComponent(id));

  if (!project) {
    notFound();
  }

  const techLinks = getRelatedTechnologiesForProject(project);
  const relatedLearning = getRelatedLearningForProject(project.id);
  const otherProjects = getProjects().filter((p) => p.id !== project.id);

  return (
    <PageShell>
      <PageHero
        eyebrow={`${project.category} • ${project.statusLabel}`}
        title={project.title}
        description={project.description}
      />

      <section className="bg-[#EFF3FA] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F6FEB] hover:text-[#195CC6] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Projects</span>
            </Link>

            <span className="font-mono text-xs text-[#5F6676]">
              /api/projects/{project.id}
            </span>
          </div>

          <Reveal>
            <GlowCard className="overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 p-6 sm:p-8 bg-[#FBFBFE] border-b lg:border-b-0 lg:border-r border-[#DCE2EE]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#DCE2EE] bg-[#EFF3FA]">
                    <Image
                      src={project.image}
                      alt={`${project.title} preview`}
                      fill
                      preload
                      sizes="(max-width: 1023px) 100vw, 640px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="blue">{project.category}</Badge>
                      <Badge variant="violet">{project.statusLabel}</Badge>
                    </div>

                    <div className="rounded-2xl bg-[#EFF3FA] border border-[#DCE2EE] p-5 space-y-2">
                      <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#1F6FEB]">
                        <Layers className="w-3.5 h-3.5" />
                        <span>Architecture Summary</span>
                      </p>
                      <p className="text-sm text-[#2A3348] leading-relaxed">
                        {project.architectureSummary}
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5F6676]">
                        Technology Stack
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {techLinks.map((tech) =>
                          tech.matched ? (
                            <Link
                              key={tech.name}
                              href={`/technologies/${tech.slug}`}
                              className="rounded-full bg-[#EFF3FA] border border-[#DCE2EE] px-3.5 py-1.5 font-mono text-xs font-medium text-[#2A3348] hover:border-[#1F6FEB] hover:text-[#1F6FEB] transition-colors"
                            >
                              {tech.name}
                            </Link>
                          ) : (
                            <span
                              key={tech.name}
                              className="rounded-full bg-[#FBFBFE] border border-[#DCE2EE] px-3.5 py-1.5 font-mono text-xs font-medium text-[#5F6676]"
                            >
                              {tech.name}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#DCE2EE] flex flex-wrap items-center gap-3">
                    <Link
                      href={`/contact?service=${encodeURIComponent(project.category)}`}
                      className={cn(
                        buttonVariants({ variant: "gradient", size: "default" })
                      )}
                    >
                      Request Similar Build
                    </Link>

                    {project.externalUrl && (
                      <a
                        href={project.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          buttonVariants({ variant: "outline", size: "default" })
                        )}
                      >
                        <span>Visit Platform</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </GlowCard>
          </Reveal>
        </div>
      </section>

      {relatedLearning.length > 0 && (
        <section className="bg-[#FBFBFE] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
            <Reveal>
              <SectionHeader
                eyebrow="Learning Connection"
                title="Related Learning"
                highlight="Focus Areas."
                description="Explore associated NextGen Learners pathways connected to this architecture."
              />
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {relatedLearning.map((program) => (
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
          </div>
        </section>
      )}

      {otherProjects.length > 0 && (
        <section
          className={cn(
            "py-16 sm:py-20",
            relatedLearning.length > 0 ? "bg-[#EFF3FA]" : "bg-[#FBFBFE]"
          )}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
            <Reveal>
              <SectionHeader
                eyebrow="More Showcases"
                title="Explore Other"
                highlight="Projects."
              />
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {otherProjects.map((item) => (
                <Link
                  key={item.id}
                  href={`/projects/${item.id}`}
                  className="block group h-full"
                >
                  <GlowCard lift className="p-5 h-full space-y-3">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#DCE2EE] bg-[#EFF3FA]">
                      <Image
                        src={item.image}
                        alt={`${item.title} preview`}
                        fill
                        sizes="(max-width: 767px) 100vw, 340px"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <Badge variant="blue">{item.category}</Badge>
                    <h3 className="font-display text-base font-bold text-[#11182C] group-hover:text-[#1F6FEB] transition-colors">
                      {item.title}
                    </h3>
                  </GlowCard>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBannerSection
        eyebrow="Start Building"
        title="Have a similar"
        highlight="project goal?"
        description="Share your requirements with NEXORA to map out architecture, milestones, and technical execution."
        primaryLabel="Start Your Project"
        primaryHref="/contact"
        secondaryLabel="Explore Technologies"
        secondaryHref="/technologies"
        surface={relatedLearning.length > 0 ? "white" : "tint"}
      />
    </PageShell>
  );
}
