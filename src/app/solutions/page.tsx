import type { Metadata } from "next";
import { PageHero } from "@/components/ui/section-header";
import { PageShell } from "@/components/ui/motion";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Discover NEXORA digital solutions: Business Websites, Web Applications, Learning Management Systems, Custom Enterprise Software, AI-Powered Applications, and Business Automation Systems.",
};

export default function SolutionsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Digital Solutions"
        title="Software Solutions Built for"
        highlight="Modern Operations."
        description="Explore modular platforms and tailored digital products built to streamline workflows, elevate brand presence, and integrate practical AI."
      />

      <SolutionsSection expandable={false} surface="tint" />
      <WhyChooseSection surface="white" />

      <CtaBannerSection
        eyebrow="Tailored Architecture"
        title="Need a tailored"
        highlight="software solution?"
        description="Share your operational goals and our engineering team will help map out the right architecture."
        primaryLabel="Start a Project"
        primaryHref="/contact"
        secondaryLabel="Explore Technologies"
        secondaryHref="/technologies"
        surface="tint"
      />
    </PageShell>
  );
}
