"use client";

import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { GlowCard } from "@/components/ui/glow-card";
import { cn } from "@/lib/utils";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="bg-[#FBFBFE] py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <GlowCard className="p-8 sm:p-12 text-center space-y-6">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-rose-600">
            <AlertTriangle className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-rose-600">
              Unexpected Error
            </p>
            <h1 className="font-display text-3xl font-extrabold text-[#11182C]">
              Something went wrong.
            </h1>
            <p className="text-sm sm:text-base text-[#5F6676] leading-relaxed">
              We encountered an error while loading this route. You can retry or
              return to the homepage.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Button type="button" variant="gradient" onClick={reset}>
              <RotateCcw className="w-4 h-4" />
              <span>Try Again</span>
            </Button>
            <Link
              href="/"
              className={cn(
                buttonVariants({ variant: "outline", size: "default" }),
                "w-full sm:w-auto"
              )}
            >
              <span>Return Home</span>
            </Link>
          </div>
        </GlowCard>
      </div>
    </section>
  );
}
