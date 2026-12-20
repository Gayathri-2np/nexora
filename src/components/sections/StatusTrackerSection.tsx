"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  AlertCircle,
  Loader2,
  CheckCircle2,
  ArrowRight,
  Clock,
} from "lucide-react";
import { INQUIRY_STATUS_LABELS, type InquiryStatus } from "@/lib/inquiries";
import { Reveal } from "@/components/ui/motion";
import { GlowCard } from "@/components/ui/glow-card";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/form-controls";
import { cn } from "@/lib/utils";

interface StatusResult {
  referenceCode: string;
  type: "contact" | "quote";
  status: InquiryStatus;
  serviceRequired: string;
  projectBudget: string;
  projectType?: string;
  timeline?: string;
  createdAt: string;
  updatedAt: string;
}

const STATUS_BADGE_VARIANT: Record<
  InquiryStatus,
  "blue" | "violet" | "subtle" | "neutral"
> = {
  new: "blue",
  in_review: "violet",
  quoted: "subtle",
  closed: "neutral",
};

function StatusTrackerInner() {
  const searchParams = useSearchParams();
  const initialRef = searchParams.get("ref") ?? "";
  const initialEmail = searchParams.get("email") ?? "";

  return (
    <StatusTrackerBody
      key={`${initialRef}|${initialEmail}`}
      initialRef={initialRef}
      initialEmail={initialEmail}
    />
  );
}

function StatusTrackerBody({
  initialRef,
  initialEmail,
}: {
  initialRef: string;
  initialEmail: string;
}) {
  const [referenceCode, setReferenceCode] = useState(initialRef);
  const [email, setEmail] = useState(initialEmail);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<StatusResult | null>(null);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    if (!referenceCode.trim() || !email.trim()) {
      setError("Please enter both your reference code and email address.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/inquiries/status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceCode: referenceCode.trim(),
          email: email.trim(),
        }),
      });

      const payload = (await response.json()) as {
        success?: boolean;
        error?: string;
        data?: StatusResult;
      };

      if (!response.ok || !payload.success || !payload.data) {
        setError(
          payload.error ||
            "No enquiry or quote matched those details. Please double-check and try again."
        );
        return;
      }

      setResult(payload.data);
    } catch {
      setError("Network error while checking status. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <GlowCard className="p-6 sm:p-8">
        <form onSubmit={handleLookup} noValidate className="space-y-5">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-[#11182C]">
              Check Your Enquiry or Quote Status
            </h2>
            <p className="text-sm text-[#5F6676]">
              Enter the reference code issued on submission (e.g.{" "}
              <code className="font-mono text-[#1F6FEB]">NX-Q-1A2B3C</code> or{" "}
              <code className="font-mono text-[#1F6FEB]">NX-C-1A2B3C</code>)
              along with the email you submitted.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="status-ref"
                className="block text-xs font-semibold text-[#2A3348]"
              >
                Reference Code <span className="text-[#1F6FEB]">*</span>
              </label>
              <Input
                id="status-ref"
                placeholder="NX-Q-XXXXXX"
                value={referenceCode}
                onChange={(e) => setReferenceCode(e.target.value)}
                className="font-mono uppercase"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="status-email"
                className="block text-xs font-semibold text-[#2A3348]"
              >
                Email Address <span className="text-[#1F6FEB]">*</span>
              </label>
              <Input
                id="status-email"
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <Button
            type="submit"
            variant="gradient"
            size="lg"
            disabled={loading}
            className="w-full sm:w-auto"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Checking...</span>
              </>
            ) : (
              <>
                <Search className="w-4 h-4" />
                <span>Check Status</span>
              </>
            )}
          </Button>
        </form>
      </GlowCard>

      {result && (
        <Reveal>
          <GlowCard className="p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#DCE2EE]">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-2xl bg-[#DCE9FC] text-[#1F6FEB] flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#5F6676]">
                    {result.type === "quote"
                      ? "Quote Request"
                      : "Contact Enquiry"}
                  </p>
                  <p className="font-mono text-lg font-bold text-[#11182C]">
                    {result.referenceCode}
                  </p>
                </div>
              </div>
              <Badge
                variant={STATUS_BADGE_VARIANT[result.status]}
                className="font-mono uppercase text-[11px]"
              >
                {INQUIRY_STATUS_LABELS[result.status]}
              </Badge>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between gap-4 border-b border-[#DCE2EE] pb-2">
                <span className="text-[#5F6676]">Service</span>
                <span className="text-[#1F6FEB] font-semibold text-right">
                  {result.serviceRequired}
                </span>
              </div>
              {result.projectType && (
                <div className="flex justify-between gap-4 border-b border-[#DCE2EE] pb-2">
                  <span className="text-[#5F6676]">Project Type</span>
                  <span className="text-[#11182C] font-semibold text-right">
                    {result.projectType}
                  </span>
                </div>
              )}
              <div className="flex justify-between gap-4 border-b border-[#DCE2EE] pb-2">
                <span className="text-[#5F6676]">Budget Range</span>
                <span className="text-[#11182C] font-semibold text-right">
                  {result.projectBudget}
                </span>
              </div>
              {result.timeline && (
                <div className="flex justify-between gap-4 border-b border-[#DCE2EE] pb-2">
                  <span className="text-[#5F6676]">Timeline</span>
                  <span className="text-[#11182C] font-semibold text-right">
                    {result.timeline}
                  </span>
                </div>
              )}
              <div className="flex justify-between gap-4 items-center pt-1 text-xs text-[#5F6676]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  Submitted: {new Date(result.createdAt).toLocaleString()}
                </span>
                <span>
                  Updated: {new Date(result.updatedAt).toLocaleString()}
                </span>
              </div>
            </div>
          </GlowCard>
        </Reveal>
      )}

      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link
          href="/contact"
          className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
        >
          <span>Send Contact Enquiry</span>
        </Link>
        <Link
          href="/quote"
          className={cn(buttonVariants({ variant: "primary", size: "sm" }))}
        >
          <span>Request a Quote</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}

export function StatusTrackerSection() {
  return (
    <section className="relative py-16 sm:py-24 bg-[#EFF3FA]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="mx-auto max-w-2xl glow-card p-8 text-sm text-[#5F6676]">
              Loading status tracker...
            </div>
          }
        >
          <StatusTrackerInner />
        </Suspense>
      </div>
    </section>
  );
}
