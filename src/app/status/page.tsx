import type { Metadata } from "next";
import { PageHero } from "@/components/ui/section-header";
import { PageShell } from "@/components/ui/motion";
import { StatusTrackerSection } from "@/components/sections/StatusTrackerSection";

export const metadata: Metadata = {
  title: "Track Enquiry",
  description:
    "Check the real-time status of your NEXORA contact enquiry or project quote request using your reference code.",
};

export default function StatusPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Request Tracker"
        title="Track Your Enquiry or"
        highlight="Quote Status."
        description="Look up the latest review status of any contact enquiry or quote request submitted to NEXORA."
      />

      <StatusTrackerSection />
    </PageShell>
  );
}
