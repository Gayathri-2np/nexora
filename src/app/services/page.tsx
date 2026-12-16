import type { Metadata } from "next";
import { Compass, Code2, ShieldCheck, Rocket } from "lucide-react";
import { PageHero, SectionHeader } from "@/components/ui/section-header";
import { PageShell, Reveal } from "@/components/ui/motion";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { GlowCard } from "@/components/ui/glow-card";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore NEXORA's core divisions: Software Development, IT Services, Events & Innovation, and AI & Emerging Technologies.",
};

export default function ServicesPage() {
  const workflowSteps = [
    {
      step: "01",
      title: "Discovery & Architecture",
      description:
        "Aligning business objectives, user workflows, and technical scope into a structured engineering blueprint.",
      icon: Compass,
    },
    {
      step: "02",
      title: "Iterative Engineering",
      description:
        "Building responsive interfaces, clean APIs, and modular software systems with transparent milestone reviews.",
      icon: Code2,
    },
    {
      step: "03",
      title: "Verification & Quality",
      description:
        "Testing cross-device responsiveness, accessibility, type safety, and performance prior to release.",
      icon: ShieldCheck,
    },
    {
      step: "04",
      title: "Deployment & Evolution",
      description:
        "Smooth rollout, system integration guidance, and ongoing technical support as requirements scale.",
      icon: Rocket,
    },
  ];

  return (
    <PageShell>
      <PageHero
        eyebrow="Our Services"
        title="Software, IT & AI Services"
        highlight="Engineered for Growth."
        description="From custom software products and dependable IT consulting to technical innovation events and Generative AI solutions."
      />

      <ServicesSection showDetailed surface="tint" />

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
            {workflowSteps.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.08}>
                <GlowCard lift className="p-6 h-full space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-lg font-extrabold text-[#1F6FEB]">
                      {item.step}
                    </span>
                    <div className="h-10 w-10 rounded-full bg-[#EFF3FA] text-[#1F6FEB] flex items-center justify-center">
                      <item.icon className="w-4 h-4" />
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
            ))}
          </div>
        </div>
      </section>

      <CtaBannerSection
        eyebrow="Service Consultation"
        title="Let's build something"
        highlight="meaningful."
        description="Discuss your project scope, system integration goals, or AI roadmap with NEXORA."
        primaryLabel="Request a Service Consultation"
        primaryHref="/contact"
        secondaryLabel="View Solutions"
        secondaryHref="/solutions"
        surface="tint"
      />
    </PageShell>
  );
}
