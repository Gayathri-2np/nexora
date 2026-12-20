import type { Metadata } from "next";
import { PageHero } from "@/components/ui/section-header";
import { PageShell } from "@/components/ui/motion";
import { LearningPlatformSection } from "@/components/sections/LearningPlatformSection";
import { LearningProgramsSection } from "@/components/sections/LearningProgramsSection";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import {
  getLearningCategories,
  getLearningPrograms,
} from "@/lib/backend/store";

export const metadata: Metadata = {
  title: "Learning",
  description:
    "Explore NextGen Learners, NEXORA's associated educational ecosystem covering Generative AI Learning, Technical Courses, Practical Projects, and Technology Workshops.",
};

export default function LearningPage() {
  const categories = getLearningCategories();
  const programs = getLearningPrograms();

  return (
    <PageShell>
      <PageHero
        eyebrow="Associated Learning Ecosystem"
        title="Learn. Build."
        highlight="Innovate."
        description="Discover the four core learning focus areas delivered through NextGen Learners — NEXORA's dedicated technology education platform."
      />

      <LearningPlatformSection surface="tint" />

      <LearningProgramsSection
        initialCategories={categories}
        initialPrograms={programs}
        surface="white"
      />

      <CtaBannerSection
        eyebrow="Applied Engineering"
        title="Explore technologies behind"
        highlight="every pathway."
        description="See how the frameworks and AI tools featured in NextGen Learners power NEXORA's software showcases."
        primaryLabel="Explore Technologies"
        primaryHref="/technologies"
        secondaryLabel="View Projects"
        secondaryHref="/projects"
        surface="tint"
      />
    </PageShell>
  );
}
