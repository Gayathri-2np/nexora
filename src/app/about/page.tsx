import type { Metadata } from "next";
import { Layers, ShieldCheck, Cpu } from "lucide-react";
import { PageHero } from "@/components/ui/section-header";
import { PageShell, Reveal } from "@/components/ui/motion";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { LearningPlatformSection } from "@/components/sections/LearningPlatformSection";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { GlowCard } from "@/components/ui/glow-card";

export const metadata: Metadata = {
  title: "About NEXORA",
  description:
    "Learn about NEXORA — our mission, vision, engineering values, and how we build reliable, scalable software and AI solutions.",
};

export default function AboutPage() {
  const pillars = [
    {
      icon: Layers,
      title: "Product-Grade Architecture",
      description:
        "We structure every web platform, custom software system, and LMS around modular boundaries so teams can iterate confidently.",
    },
    {
      icon: Cpu,
      title: "Applied AI & Automation",
      description:
        "From generative AI assistants to automated operational workflows, we focus on practical AI integrations that improve real productivity.",
    },
    {
      icon: ShieldCheck,
      title: "Long-Term Partnership",
      description:
        "Beyond initial delivery, NEXORA supports organizations through IT consulting, system integration, and technical stewardship.",
    },
  ];

  return (
    <PageShell>
      <PageHero
        eyebrow="About NEXORA"
        title="Engineering Digital Systems"
        highlight="Built to Endure."
        description="NEXORA is a software development and IT solutions company transforming ideas into practical, scalable, and intelligent digital products."
      />

      {/* Engineering Philosophy Section */}
      <section className="bg-[#EFF3FA] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 0.08}>
                <GlowCard lift className="p-7 h-full space-y-4">
                  <div className="h-12 w-12 rounded-full bg-[#1F6FEB] text-white flex items-center justify-center shadow-sm">
                    <pillar.icon className="w-5 h-5" />
                  </div>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-[#11182C]">
                    {pillar.title}
                  </h2>
                  <p className="text-sm text-[#5F6676] leading-relaxed">
                    {pillar.description}
                  </p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AboutSection surface="white" />
      <WhyChooseSection surface="tint" />
      <LearningPlatformSection surface="white" />

      <CtaBannerSection
        eyebrow="Collaborate With Us"
        title="Ready to collaborate with"
        highlight="NEXORA?"
        description="Explore our engineering services or start a conversation about your upcoming software initiative."
        primaryLabel="Start a Project"
        primaryHref="/contact"
        secondaryLabel="Explore Services"
        secondaryHref="/services"
        surface="tint"
      />
    </PageShell>
  );
}
