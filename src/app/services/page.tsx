import type { Metadata } from "next";
import { Compass, Code2, ShieldCheck, Rocket } from "lucide-react";
import { getServicesData } from "@/lib/backend/content-store";
import { PageHero, SectionHeader } from "@/components/ui/section-header";
import { PageShell, Reveal } from "@/components/ui/motion";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { GlowCard } from "@/components/ui/glow-card";

const WORKFLOW_ICONS = {
  Compass,
  Code2,
  ShieldCheck,
  Rocket,
} as const;

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore NEXORA's core divisions: Software Development, IT Services, Events & Innovation, and AI & Emerging Technologies.",
};

export default async function ServicesPage() {
  const data = await getServicesData();

  return (
    <PageShell>
      <PageHero
        eyebrow={data.hero.eyebrow}
        title={data.hero.title}
        highlight={data.hero.highlight}
        description={data.hero.description}
      />

      <ServicesSection showDetailed surface="tint" items={data.services} />

      {/* Engagement & Delivery Process */}
      <section className="bg-[#FBFBFE] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="How We Deliver"
              title="Structured Engineering"
              highlight="Execution."
              description="Every engagement follows a clear, collaborative path from initial architecture to production verification."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {data.workflowSteps.map((item, idx) => {
              const Icon = WORKFLOW_ICONS[item.icon];
              return (
                <Reveal key={item.step} delay={idx * 0.08}>
                  <GlowCard lift className="p-6 h-full space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-lg font-extrabold text-[#1F6FEB]">
                        {item.step}
                      </span>
                      <div className="h-10 w-10 rounded-full bg-[#EFF3FA] text-[#1F6FEB] flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#11182C]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#5F6676] leading-relaxed">
                      {item.description}
                    </p>
                  </GlowCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBannerSection
        eyebrow={data.cta.eyebrow}
        title={data.cta.title}
        highlight={data.cta.highlight}
        description={data.cta.description}
        primaryLabel={data.cta.primaryLabel}
        primaryHref={data.cta.primaryHref}
        secondaryLabel={data.cta.secondaryLabel}
        secondaryHref={data.cta.secondaryHref}
        surface="tint"
      />
    </PageShell>
  );
}
