import type { Metadata } from "next";
import { Shield, Zap, Layers } from "lucide-react";
import { PageHero } from "@/components/ui/section-header";
import { PageShell, Reveal } from "@/components/ui/motion";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { GlowCard } from "@/components/ui/glow-card";

export const metadata: Metadata = {
  title: "Technologies",
  description:
    "Explore the modern technology stack supported by NEXORA across Frontend, Backend, Database, Tools, and AI capabilities.",
};

export default function TechnologiesPage() {
  const principles = [
    {
      icon: Zap,
      title: "Performance-First Web Delivery",
      description:
        "Utilizing Next.js App Router, React server/client boundaries, and optimized assets for fast, responsive interfaces.",
    },
    {
      icon: Layers,
      title: "Composable Full-Stack Layers",
      description:
        "Pairing TypeScript frontends with Node.js, Express.js, or Python services backed by PostgreSQL, MongoDB, or Supabase.",
    },
    {
      icon: Shield,
      title: "Modern Tooling & Applied AI",
      description:
        "Standardizing on Git, GitHub, Figma, and Docker alongside Generative AI APIs and structured automation workflows.",
    },
  ];

  return (
    <PageShell>
      <PageHero
        eyebrow="Technology Stack"
        title="Modern Engineering"
        highlight="Capabilities."
        description="NEXORA builds on proven, maintainable frameworks and emerging AI tools to deliver dependable digital systems."
      />

      <TechStackSection surface="tint" />

      <section className="bg-[#FBFBFE] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {principles.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.08}>
                <GlowCard lift className="p-7 h-full space-y-4">
                  <div className="h-12 w-12 rounded-full bg-[#1F6FEB] text-white flex items-center justify-center shadow-sm">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#11182C]">
                    {item.title}
                  </h2>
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
        eyebrow="Applied Stack"
        title="See these technologies"
        highlight="in action."
        description="Explore NEXORA's portfolio showcases or start planning your technical architecture with our team."
        primaryLabel="View Projects"
        primaryHref="/projects"
        secondaryLabel="Start a Project"
        secondaryHref="/contact"
        surface="tint"
      />
    </PageShell>
  );
}
