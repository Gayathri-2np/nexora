import type { Metadata } from "next";
import { PageHero } from "@/components/ui/section-header";
import { PageShell } from "@/components/ui/motion";
import { QuoteSection } from "@/components/sections/QuoteSection";

export const metadata: Metadata = {
  title: "Get a Quote",
  description:
    "Request a detailed project quote from NEXORA for custom software, web applications, IT services, or AI solutions.",
};

export default function QuotePage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Get a Quote"
        title="Request a Custom"
        highlight="Project Quote."
        description="Tell us about your project type, timeline, budget, and required capabilities. We'll log your brief and issue a reference code immediately."
      />

      <QuoteSection surface="tint" />
    </PageShell>
  );
}
