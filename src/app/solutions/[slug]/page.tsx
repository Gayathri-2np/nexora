import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import {
  getSolutionBySlug,
  getSolutionSlugs,
} from "@/lib/backend/content-store";
import { PageHero, SectionHeader } from "@/components/ui/section-header";
import { PageShell, Reveal } from "@/components/ui/motion";
import { GlowCard } from "@/components/ui/glow-card";
import { buttonVariants } from "@/components/ui/button";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { cn } from "@/lib/utils";

export async function generateStaticParams() {
  const slugs = await getSolutionSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = await getSolutionBySlug(slug);
  if (!detail) {
    return { title: "Solution Not Found" };
  }

  return {
    title: detail.solution.title,
    description: detail.solution.shortDescription,
  };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detail = await getSolutionBySlug(slug);
  if (!detail) {
    notFound();
  }

  const { solution, relatedService, relatedSolutions } = detail;

  return (
    <PageShell>
      <PageHero
        eyebrow="NEXORA Solution Blueprint"
        title={solution.title}
        highlight="Architecture."
        description={solution.shortDescription}
      />

      <section className="bg-[#EFF3FA] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F6FEB] hover:text-[#195CC6] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Solutions</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <Reveal className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#DCE2EE] bg-white shadow-[0_22px_44px_-20px_rgba(17,24,44,0.24)]">
                <Image
                  src={solution.image}
                  alt={`${solution.title} — NEXORA solution`}
                  fill
                  preload
                  sizes="(max-width: 1023px) 100vw, 540px"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <GlowCard className="p-6 sm:p-8 space-y-6">
                <div className="space-y-3">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1F6FEB]">
                    Overview
                  </p>
                  <p className="text-sm sm:text-base text-[#5F6676] leading-relaxed">
                    {solution.fullDescription}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#DCE2EE] space-y-3">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5F6676]">
                    Included Engineering Capabilities
                  </p>
                  <ul className="space-y-2.5">
                    {solution.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-center gap-2.5 text-sm text-[#11182C]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#1F6FEB] shrink-0" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#DCE2EE] flex flex-col sm:flex-row gap-3">
                  <Link
                    href={`/contact?service=${encodeURIComponent(solution.title)}`}
                    className={cn(
                      buttonVariants({ variant: "gradient", size: "default" }),
                      "w-full sm:w-auto"
                    )}
                  >
                    <span>Request This Solution</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  {relatedService && (
                    <Link
                      href={`/services/${relatedService.id}`}
                      className={cn(
                        buttonVariants({ variant: "outline", size: "default" }),
                        "w-full sm:w-auto"
                      )}
                    >
                      <span>{relatedService.title}</span>
                    </Link>
                  )}
                </div>
              </GlowCard>
            </Reveal>
          </div>
        </div>
      </section>

      {relatedSolutions.length > 0 && (
        <section className="bg-[#FBFBFE] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeader
                eyebrow="Explore More"
                title="Related Digital"
                highlight="Solutions."
                description="Browse other modular platforms engineered by NEXORA."
              />
            </Reveal>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedSolutions.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 0.06}>
                  <GlowCard lift className="p-6 h-full flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <h3 className="font-display text-lg font-bold text-[#11182C]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#5F6676] leading-relaxed">
                        {item.shortDescription}
                      </p>
                    </div>
                    <Link
                      href={`/solutions/${item.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F6FEB] hover:text-[#195CC6] transition-colors"
                    >
                      <span>View Solution</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </GlowCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBannerSection
        eyebrow="Tailored Architecture"
        title="Ready to build your"
        highlight={`${solution.title}?`}
        description="Share your operational requirements and we'll help map out the implementation roadmap."
        primaryLabel="Start a Project"
        primaryHref={`/contact?service=${encodeURIComponent(solution.title)}`}
        secondaryLabel="Explore Technologies"
        secondaryHref="/technologies"
        surface="tint"
      />
    </PageShell>
  );
}
