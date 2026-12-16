import React from "react";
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

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CompanyIntroSection surface="tint" />
      <ServicesSection surface="white" />
      <SolutionsSection expandable surface="tint" />
      <TechStackSection surface="white" />
      <ProjectsSection surface="tint" />
      <TeamSection surface="white" />
      <LearningPlatformSection surface="tint" />
      <WhyChooseSection surface="white" />
      <ContactSection surface="tint" />
    </>
  );
}
