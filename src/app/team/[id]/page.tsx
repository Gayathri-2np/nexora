import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getTeamMemberById, getTeamMembers } from "@/lib/backend/store";
import { PageHero, SectionHeader } from "@/components/ui/section-header";
import { PageShell, Reveal } from "@/components/ui/motion";
import { Badge } from "@/components/ui/badge";
import { GlowCard } from "@/components/ui/glow-card";
import { buttonVariants } from "@/components/ui/button";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { cn } from "@/lib/utils";

const ACCENT_TEXT = {
  cyan: "text-[#1F6FEB]",
  blue: "text-[#2563EB]",
  purple: "text-[#7638E8]",
} as const;

export async function generateStaticParams() {
  return getTeamMembers().map((member) => ({ id: member.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const member = getTeamMemberById(decodeURIComponent(id));

  if (!member) {
    return { title: "Team Member Not Found" };
  }

  return {
    title: `${member.name} — ${member.designation}`,
    description: `${member.name}, ${member.designation} at NEXORA.`,
  };
}

export default async function TeamMemberDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const member = getTeamMemberById(decodeURIComponent(id));

  if (!member) {
    notFound();
  }

  const otherMembers = getTeamMembers().filter((m) => m.id !== member.id);

  return (
    <PageShell>
      <PageHero
        eyebrow="NEXORA Leadership"
        title={member.name}
        description={member.designation}
      />

      <section className="bg-[#EFF3FA] py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/team"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F6FEB] hover:text-[#195CC6] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Leadership</span>
            </Link>

            <span className="font-mono text-xs text-[#5F6676]">
              /api/team/{member.id}
            </span>
          </div>

          <Reveal>
            <GlowCard className="p-6 sm:p-10">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-5">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#DCE2EE] bg-[#EFF3FA]">
                    {member.photo ? (
                      <Image
                        src={member.photo}
                        alt={`${member.name} — ${member.designation}`}
                        fill
                        preload
                        sizes="(max-width: 767px) 100vw, 360px"
                        className="object-cover object-top"
                      />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center font-display text-5xl font-extrabold text-[#1F6FEB]">
                        {member.initials}
                      </span>
                    )}
                  </div>
                </div>

                <div className="md:col-span-7 space-y-5">
                  <Badge variant="blue">Verified Leadership Profile</Badge>

                  <div className="space-y-1.5">
                    <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#11182C]">
                      {member.name}
                    </h2>
                    <p
                      className={cn(
                        "text-sm sm:text-base font-bold uppercase tracking-wider",
                        ACCENT_TEXT[member.accent]
                      )}
                    >
                      {member.designation}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-[#5F6676] leading-relaxed">
                    Part of the three-member leadership team guiding NEXORA&apos;s
                    software engineering vision, technology architecture, and
                    associated learning ecosystem.
                  </p>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      href="/contact"
                      className={cn(
                        buttonVariants({ variant: "gradient", size: "default" })
                      )}
                    >
                      Contact NEXORA
                    </Link>
                    <Link
                      href="/projects"
                      className={cn(
                        buttonVariants({ variant: "outline", size: "default" })
                      )}
                    >
                      View Projects
                    </Link>
                  </div>
                </div>
              </div>
            </GlowCard>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#FBFBFE] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal>
            <SectionHeader
              eyebrow="Leadership Team"
              title="Other NEXORA"
              highlight="Leaders."
            />
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {otherMembers.map((other) => (
              <Link
                key={other.id}
                href={`/team/${other.id}`}
                className="block group"
              >
                <GlowCard
                  lift
                  className="p-5 flex items-center gap-4 justify-between"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="relative h-16 w-16 rounded-xl overflow-hidden border border-[#DCE2EE] bg-[#EFF3FA] shrink-0">
                      {other.photo ? (
                        <Image
                          src={other.photo}
                          alt={`${other.name} — ${other.designation}`}
                          fill
                          sizes="64px"
                          className="object-cover object-top"
                        />
                      ) : (
                        <span className="flex h-full w-full items-center justify-center font-display text-lg font-extrabold text-[#1F6FEB]">
                          {other.initials}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-bold text-[#11182C] group-hover:text-[#1F6FEB] transition-colors truncate">
                        {other.name}
                      </h3>
                      <p
                        className={cn(
                          "text-xs font-semibold uppercase tracking-wider truncate",
                          ACCENT_TEXT[other.accent]
                        )}
                      >
                        {other.designation}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#1F6FEB] shrink-0" />
                </GlowCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBannerSection
        eyebrow="Work With Us"
        title="Connect with the"
        highlight="NEXORA team."
        description="Discuss software development, IT services, technical workshops, or AI integration initiatives."
        primaryLabel="Get in Touch"
        primaryHref="/contact"
        secondaryLabel="Explore Learning"
        secondaryHref="/learning"
        surface="tint"
      />
    </PageShell>
  );
}
