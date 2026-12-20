import type { Metadata } from "next";
import { getSolutionsData } from "@/lib/backend/content-store";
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

export default async function SolutionsPage() {
  const data = await getSolutionsData();

  return (
    <PageShell>
      <PageHero
        eyebrow={data.hero.eyebrow}
        title={data.hero.title}
        highlight={data.hero.highlight}
        description={data.hero.description}
      />

      <SolutionsSection expandable={false} surface="tint" items={data.solutions} />
      <WhyChooseSection surface="white" />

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
