import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, CheckCircle2 } from "lucide-react";
import {
  getServiceBySlug,
  getServiceSlugs,
} from "@/lib/backend/content-store";
import { PageHero, SectionHeader } from "@/components/ui/section-header";
import { PageShell, Reveal } from "@/components/ui/motion";
import { GlowCard } from "@/components/ui/glow-card";
import { buttonVariants } from "@/components/ui/button";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { cn } from "@/lib/utils";

export async function generateStaticParams() {
  const slugs = await getServiceSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = await getServiceBySlug(slug);
  if (!detail) {
    return { title: "Service Not Found" };
  }

  return {
    title: detail.service.title,
    description: detail.service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detail = await getServiceBySlug(slug);
  if (!detail) {
    notFound();
  }

  const { service, relatedServices, relatedSolutions } = detail;

  return (
    <PageShell>
      <PageHero
        eyebrow={service.code}
        title={service.title}
        highlight="Division."
        description={service.description}
      />

      <section className="bg-[#EFF3FA] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F6FEB] hover:text-[#195CC6] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Services</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <Reveal className="lg:col-span-6">
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-3xl border border-[#DCE2EE] bg-white shadow-[0_22px_44px_-20px_rgba(17,24,44,0.24)]">
                <Image
                  src={service.image}
                  alt={`${service.title} — NEXORA service`}
                  fill
                  preload
                  sizes="(max-width: 1023px) 100vw, 540px"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6 space-y-6">
              <GlowCard className="p-6 sm:p-8 space-y-6">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1F6FEB] mb-3">
                    Core Activities
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.activities.map((activity) => (
                      <li
                        key={activity}
                        className="flex items-center gap-2.5 text-sm font-medium text-[#11182C]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#1F6FEB] shrink-0" />
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-[#DCE2EE]">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5F6676] mb-3">
                    Key Deliverables
                  </p>
                  <ul className="space-y-2.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#5F6676]"
                      >
                        <Check className="w-4 h-4 text-[#1F6FEB] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#DCE2EE]">
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className={cn(
                      buttonVariants({ variant: "gradient", size: "default" }),
                      "w-full sm:w-auto"
                    )}
                  >
                    <span>Discuss {service.title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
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
                eyebrow="Related Solutions"
                title="Solutions Powered by"
                highlight={service.title}
                description="Explore pre-structured digital solutions delivered through this division."
              />
            </Reveal>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedSolutions.map((solution, idx) => (
                <Reveal key={solution.id} delay={idx * 0.06}>
                  <GlowCard lift className="p-6 h-full flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <h3 className="font-display text-lg font-bold text-[#11182C]">
                        {solution.title}
                      </h3>
                      <p className="text-sm text-[#5F6676] leading-relaxed">
                        {solution.shortDescription}
                      </p>
                    </div>
                    <Link
                      href={`/solutions/${solution.id}`}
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

      {relatedServices.length > 0 && (
        <section className="bg-[#EFF3FA] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionHeader
                eyebrow="Other Divisions"
                title="Explore More"
                highlight="NEXORA Services."
                description="Navigate across our full engineering and technology advisory portfolio."
              />
            </Reveal>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedServices.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 0.06}>
                  <GlowCard lift className="p-6 h-full flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1F6FEB]">
                        {item.code}
                      </p>
                      <h3 className="font-display text-lg font-bold text-[#11182C]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#5F6676] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <Link
                      href={`/services/${item.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F6FEB] hover:text-[#195CC6] transition-colors"
                    >
                      <span>Explore Division</span>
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
        eyebrow="Start a Conversation"
        title="Ready to move forward with"
        highlight={`${service.title}?`}
        description="Share your goals, timeline, or architecture questions with our engineering team."
        primaryLabel="Request Consultation"
        primaryHref={`/contact?service=${encodeURIComponent(service.title)}`}
        secondaryLabel="View All Solutions"
        secondaryHref="/solutions"
        surface="white"
      />
    </PageShell>
  );
}
