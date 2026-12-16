import type { Metadata } from "next";
import { PageHero } from "@/components/ui/section-header";
import { PageShell } from "@/components/ui/motion";
import { TeamSection } from "@/components/sections/TeamSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Meet the leadership team of NEXORA: Anesh Kumar (Founder & CEO), Tharun E (Co-Founder & CTO), and Shrujana G (Chief Academic Officer).",
};

export default function TeamPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Leadership"
        title="The Leadership Behind"
        highlight="NEXORA."
        description="Focused on software innovation, scalable architecture, and bridging industry engineering with practical technology learning."
      />

      <TeamSection surface="tint" />
      <AboutSection surface="white" />

      <CtaBannerSection
        eyebrow="Work With Us"
        title="Connect with the"
        highlight="NEXORA team."
        description="Reach out to discuss software development, IT services, technical workshops, or AI integration initiatives."
        primaryLabel="Get in Touch"
        primaryHref="/contact"
        secondaryLabel="View Projects"
        secondaryHref="/projects"
        surface="tint"
      />
    </PageShell>
  );
}
