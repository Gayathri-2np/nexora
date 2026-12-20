import React from "react";
import { getHomeData } from "@/lib/backend/content-store";
import { HeroSection } from "@/components/sections/HeroSection";
import { CompanyIntroSection } from "@/components/sections/CompanyIntroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { LearningPlatformSection } from "@/components/sections/LearningPlatformSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default async function HomePage() {
  const data = await getHomeData();

  return (
    <>
      <HeroSection content={data.hero} />
      <CompanyIntroSection
        surface="tint"
        heading={data.aboutIntro.heading}
        description={data.aboutIntro.description}
        highlights={data.aboutIntro.highlights}
      />
      <ServicesSection surface="white" items={data.services} />
      <SolutionsSection expandable surface="tint" items={data.solutions} />
      <TechStackSection surface="white" />
      <ProjectsSection surface="tint" />
      <TeamSection surface="white" />
      <LearningPlatformSection surface="tint" />
      <WhyChooseSection surface="white" />
      <ContactSection surface="tint" />
    </>
  );
}
