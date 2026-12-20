import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { GlowCard } from "@/components/ui/glow-card";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <section className="bg-[#FBFBFE] py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <GlowCard className="p-8 sm:p-12 text-center space-y-6">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DCE9FC] text-[#1F6FEB]">
            <Compass className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1F6FEB]">
              404 — Route Not Found
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#11182C]">
              This page doesn&apos;t exist.
            </h1>
            <p className="text-sm sm:text-base text-[#5F6676] leading-relaxed">
              The route you requested could not be found. Return home or browse
              our services and solutions.
            </p>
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
  );
}
