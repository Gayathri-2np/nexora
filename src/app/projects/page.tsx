import type { Metadata } from "next";
import { PageHero } from "@/components/ui/section-header";
import { PageShell } from "@/components/ui/motion";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { LearningPlatformSection } from "@/components/sections/LearningPlatformSection";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "View NEXORA's software engineering showcases and associated platforms across Websites, Web Applications, Software Solutions, and AI Projects.",
};

export default function ProjectsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Portfolio & Showcases"
        title="Turning Ideas Into"
        highlight="Digital Reality."
        description="Explore NEXORA's solution blueprints, engineering showcases, and associated platforms across web, enterprise software, and AI."
      />

      <ProjectsSection surface="tint" />
      <LearningPlatformSection surface="white" />

      <CtaBannerSection
        eyebrow="Build With NEXORA"
        title="Have a software product"
        highlight="in mind?"
        description="Let's design and engineer your next website, application, or AI-powered platform together."
        primaryLabel="Start Your Project"
        primaryHref="/contact"
        secondaryLabel="Explore Services"
        secondaryHref="/services"
        surface="tint"
      />
    </PageShell>
  );
}
