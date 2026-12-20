import type { Metadata } from "next";
import { Layers, ShieldCheck, Cpu } from "lucide-react";
import { getAboutData } from "@/lib/backend/content-store";
import { PageHero } from "@/components/ui/section-header";
import { PageShell, Reveal } from "@/components/ui/motion";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { LearningPlatformSection } from "@/components/sections/LearningPlatformSection";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { GlowCard } from "@/components/ui/glow-card";

const PILLAR_ICONS = {
  Layers,
  Cpu,
  ShieldCheck,
} as const;

export const metadata: Metadata = {
  title: "About NEXORA",
  description:
    "Learn about NEXORA — our mission, vision, engineering values, and how we build reliable, scalable software and AI solutions.",
};

export default async function AboutPage() {
  const data = await getAboutData();

  return (
    <PageShell>
      <PageHero
        eyebrow={data.hero.eyebrow}
        title={data.hero.title}
        highlight={data.hero.highlight}
        description={data.hero.description}
      />

      {/* Engineering Philosophy Section */}
      <section className="bg-[#EFF3FA] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[pillar.icon];
              return (
                <Reveal key={pillar.id} delay={idx * 0.08}>
                  <GlowCard lift className="p-7 h-full space-y-4">
                    <div className="h-12 w-12 rounded-full bg-[#1F6FEB] text-white flex items-center justify-center shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-[#11182C]">
                      {pillar.title}
                    </h2>
                    <p className="text-sm text-[#5F6676] leading-relaxed">
                      {pillar.description}
                    </p>
                  </GlowCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <AboutSection surface="white" content={data.about} />
      <WhyChooseSection surface="tint" />
      <LearningPlatformSection surface="white" />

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
