import type { Metadata } from "next";
import { PageHero } from "@/components/ui/section-header";
import { PageShell } from "@/components/ui/motion";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project or send an enquiry to NEXORA for software development, IT services, custom applications, or AI solutions.",
};

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Get In Touch"
        title="Start Your Digital Project"
        highlight="With NEXORA."
        description="Share your project scope, preferred service, and goals using our interactive frontend enquiry preview."
      />

      <ContactSection surface="tint" />
    </PageShell>
  );
}
