import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { PageShell } from "@/components/ui/motion";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { GlowCard } from "@/components/ui/glow-card";
import { cn } from "@/lib/utils";

export default function NotFound() {
  const quickRoutes = [
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Solutions", href: "/solutions" },
    { label: "Technologies", href: "/technologies" },
    { label: "Projects", href: "/projects" },
    { label: "Team", href: "/team" },
    { label: "Learning", href: "/learning" },
    { label: "Contact", href: "/contact" },
    { label: "Get a Quote", href: "/quote" },
    { label: "Track Enquiry", href: "/status" },
  ];

  return (
    <PageShell>
      <section className="bg-[#EFF3FA] py-24 sm:py-32">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <GlowCard className="p-8 sm:p-12 text-center space-y-6">
            <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DCE9FC] text-[#1F6FEB]">
              <Compass className="w-7 h-7" />
            </div>

            <div className="space-y-2.5">
              <div className="flex justify-center">
                <Badge variant="blue" className="font-mono uppercase text-[11px]">
                  404 — Route Not Found
                </Badge>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#11182C]">
                We couldn&apos;t find that page.
              </h1>
              <p className="text-sm sm:text-base text-[#5F6676] max-w-lg mx-auto leading-relaxed">
                The page or resource route you requested does not exist or may
                have moved. Explore one of NEXORA&apos;s main sections below.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-2.5">
              {quickRoutes.map((route) => (
                <Link
                  key={route.href}
                  href={route.href}
                  className="rounded-full bg-[#FBFBFE] border border-[#DCE2EE] px-4 py-2 text-xs sm:text-sm font-semibold text-[#2A3348] hover:border-[#1F6FEB] hover:text-[#1F6FEB] transition-colors"
                >
                  {route.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                href="/"
                className={cn(
                  buttonVariants({ variant: "gradient", size: "default" }),
                  "w-full sm:w-auto"
                )}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </Link>
              <Link
                href="/services"
                className={cn(
                  buttonVariants({ variant: "outline", size: "default" }),
                  "w-full sm:w-auto"
                )}
              >
                <span>Explore Services</span>
              </Link>
            </div>
          </GlowCard>
        </div>
      </section>
    </PageShell>
  );
}
