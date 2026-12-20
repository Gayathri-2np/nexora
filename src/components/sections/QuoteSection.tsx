"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Loader2,
  Copy,
  Check,
  Clock,
  ShieldCheck,
  FileText,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import {
  SERVICE_OPTIONS,
  BUDGET_OPTIONS,
  TIMELINE_OPTIONS,
  PROJECT_TYPE_OPTIONS,
  QUOTE_FEATURE_OPTIONS,
  PREFERRED_CONTACT_OPTIONS,
  INQUIRY_STATUS_LABELS,
  matchOption,
  validateQuoteInput,
  type InquiryStatus,
  type QuoteSubmissionInput,
} from "@/lib/inquiries";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input, Textarea, Select } from "@/components/ui/form-controls";
import { Badge } from "@/components/ui/badge";
import { GlowCard } from "@/components/ui/glow-card";
import { cn } from "@/lib/utils";

type QuoteFormErrors = Partial<Record<string, string>>;

interface QuoteSubmissionResult {
  referenceCode: string;
  status: InquiryStatus;
  createdAt: string;
  data: Omit<QuoteSubmissionInput, "website">;
}

const INITIAL_QUOTE: QuoteSubmissionInput = {
  fullName: "",
  email: "",
  phone: "",
  companyName: "",
  serviceRequired: "",
  projectType: "",
  projectBudget: "",
  timeline: "",
  features: [],
  referenceUrl: "",
  preferredContactMethod: "Email",
  projectDescription: "",
  website: "",
};

function QuoteFormInner() {
  const searchParams = useSearchParams();
  const initialService = matchOption(
    searchParams.get("service") ?? "",
    SERVICE_OPTIONS
  );
  const initialType = matchOption(
    searchParams.get("type") ?? "",
    PROJECT_TYPE_OPTIONS
  );
  const initialBudget = matchOption(
    searchParams.get("budget") ?? "",
    BUDGET_OPTIONS
  );

  return (
    <QuoteFormBody
      key={`${initialService}|${initialType}|${initialBudget}`}
      initialService={initialService}
      initialType={initialType}
      initialBudget={initialBudget}
    />
  );
}

function QuoteFormBody({
  initialService,
  initialType,
  initialBudget,
}: {
  initialService: string;
  initialType: string;
  initialBudget: string;
}) {
  const [values, setValues] = useState<QuoteSubmissionInput>({
    ...INITIAL_QUOTE,
    serviceRequired: initialService,
    projectType: initialType,
    projectBudget: initialBudget,
  });
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState<QuoteSubmissionResult | null>(
    null
  );

  const handleChange = (
    field: Exclude<keyof QuoteSubmissionInput, "features">,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) setSubmitError(null);
  };

  const toggleFeature = (feature: string) => {
    setValues((prev) => {
      const exists = prev.features.includes(feature);
      return {
        ...prev,
        features: exists
          ? prev.features.filter((f) => f !== feature)
          : [...prev.features, feature],
      };
    });
  };

  const handleCopyRef = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.referenceCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const clientCheck = validateQuoteInput(values);
    if (!clientCheck.success) {
      setErrors(clientCheck.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json()) as {
        success?: boolean;
        error?: string;
        errors?: Record<string, string>;
        referenceCode?: string;
        status?: InquiryStatus;
        createdAt?: string;
        data?: Omit<QuoteSubmissionInput, "website">;
      };

      if (!response.ok || !payload.success) {
        if (payload.errors) {
          setErrors(payload.errors);
        }
        setSubmitError(
          payload.error ||
            "Could not submit your quote request. Please try again."
        );
        return;
      }

      setSubmitted({
        referenceCode: payload.referenceCode ?? "NX-Q-RECEIVED",
        status: payload.status ?? "new",
        createdAt: payload.createdAt ?? new Date().toISOString(),
        data: payload.data ?? {
          fullName: values.fullName,
          email: values.email,
          phone: values.phone,
          companyName: values.companyName,
          serviceRequired: values.serviceRequired,
          projectType: values.projectType,
          projectBudget: values.projectBudget,
          timeline: values.timeline,
          features: values.features,
          referenceUrl: values.referenceUrl,
          preferredContactMethod: values.preferredContactMethod,
          projectDescription: values.projectDescription,
        },
      });
    } catch {
      setSubmitError(
        "Network error while submitting your quote request. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setValues(INITIAL_QUOTE);
    setErrors({});
    setSubmitError(null);
    setCopied(false);
  };

  return (
    <GlowCard className="p-6 sm:p-8 lg:p-10">
      {submitted ? (
        <div className="space-y-6 py-2">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DCE9FC] text-[#1F6FEB]">
            <CheckCircle2 className="w-7 h-7" />
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="blue" className="font-mono uppercase text-[11px]">
                Quote Request Submitted
              </Badge>
              <Badge variant="violet" className="font-mono uppercase text-[11px]">
                Status: {INQUIRY_STATUS_LABELS[submitted.status]}
              </Badge>
            </div>
            <h3 className="font-display text-2xl font-bold text-[#11182C]">
              Thank You, {submitted.data.fullName}.
            </h3>
            <p className="text-sm text-[#5F6676] leading-relaxed">
              Your project scope has been saved to our backend. Use the reference
              code below with your email address to track the review status at
              any time.
            </p>
          </div>

          <div className="rounded-xl bg-[#EFF3FA] border border-[#1F6FEB]/25 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-[#5F6676]">
                Your Quote Reference Code
              </p>
              <p className="font-mono text-xl font-bold text-[#11182C] mt-0.5">
                {submitted.referenceCode}
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleCopyRef}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Code</span>
                </>
              )}
            </Button>
          </div>

          <div className="rounded-xl bg-[#FBFBFE] border border-[#DCE2EE] p-5 space-y-2.5 text-sm">
            <div className="flex justify-between gap-4 border-b border-[#DCE2EE] pb-2">
              <span className="text-[#5F6676]">Company</span>
              <span className="text-[#11182C] font-semibold text-right">
                {submitted.data.companyName}
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#DCE2EE] pb-2">
              <span className="text-[#5F6676]">Service</span>
              <span className="text-[#1F6FEB] font-semibold text-right">
                {submitted.data.serviceRequired}
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#DCE2EE] pb-2">
              <span className="text-[#5F6676]">Project Type</span>
              <span className="text-[#11182C] font-semibold text-right">
                {submitted.data.projectType}
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#DCE2EE] pb-2">
              <span className="text-[#5F6676]">Budget Range</span>
              <span className="text-[#11182C] font-semibold text-right">
                {submitted.data.projectBudget}
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#DCE2EE] pb-2">
              <span className="text-[#5F6676]">Target Timeline</span>
              <span className="text-[#11182C] font-semibold text-right">
                {submitted.data.timeline}
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#DCE2EE] pb-2">
              <span className="text-[#5F6676]">Preferred Contact</span>
              <span className="text-[#11182C] font-semibold text-right">
                {submitted.data.preferredContactMethod}
              </span>
            </div>
            {submitted.data.features.length > 0 && (
              <div className="pt-1 space-y-2">
                <span className="text-[#5F6676] block">Selected Features</span>
                <div className="flex flex-wrap gap-1.5">
                  {submitted.data.features.map((feat) => (
                    <Badge key={feat} variant="subtle" className="text-[11px]">
                      {feat}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/status?ref=${encodeURIComponent(submitted.referenceCode)}&email=${encodeURIComponent(submitted.data.email)}`}
              className={cn(buttonVariants({ variant: "gradient", size: "default" }))}
            >
              <span>Track Quote Status</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Button type="button" variant="outline" onClick={handleReset}>
              <RotateCcw className="w-4 h-4" />
              <span>Request Another Quote</span>
            </Button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          suppressHydrationWarning
          className="space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#DCE2EE]">
            <h3 className="font-display text-xl font-bold text-[#11182C]">
              Detailed Project Quote Form
            </h3>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1F6FEB]">
              Live Backend Connected
            </span>
          </div>

          {submitError && (
            <div
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{submitError}</span>
            </div>
          )}

          {/* Honeypot field for basic spam filtering */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="quote-website">Website</label>
            <input
              id="quote-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={values.website}
              onChange={(e) => handleChange("website", e.target.value)}
            />
          </div>

          {/* Group 1: Contact Information */}
          <div className="space-y-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5F6676]">
              1. Contact Information
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="quote-fullName"
                  className="block text-xs font-semibold text-[#2A3348]"
                >
                  Full Name <span className="text-[#1F6FEB]">*</span>
                </label>
                <Input
                  id="quote-fullName"
                  placeholder="Enter your full name"
                  value={values.fullName}
                  onChange={(e) => handleChange("fullName", e.target.value)}
                  aria-invalid={Boolean(errors.fullName)}
                />
                {errors.fullName && (
                  <p className="flex items-center gap-1.5 text-xs text-rose-600">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="quote-email"
                  className="block text-xs font-semibold text-[#2A3348]"
                >
                  Work Email <span className="text-[#1F6FEB]">*</span>
                </label>
                <Input
                  id="quote-email"
                  type="email"
                  placeholder="you@company.com"
                  value={values.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && (
                  <p className="flex items-center gap-1.5 text-xs text-rose-600">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="quote-phone"
                  className="block text-xs font-semibold text-[#2A3348]"
                >
                  Phone Number <span className="text-[#1F6FEB]">*</span>
                </label>
                <Input
                  id="quote-phone"
                  type="tel"
                  placeholder="+91 00000 00000"
                  value={values.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                />
                {errors.phone && (
                  <p className="flex items-center gap-1.5 text-xs text-rose-600">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="quote-companyName"
                  className="block text-xs font-semibold text-[#2A3348]"
                >
                  Company / Organization <span className="text-[#1F6FEB]">*</span>
                </label>
                <Input
                  id="quote-companyName"
                  placeholder="Organization or startup name"
                  value={values.companyName}
                  onChange={(e) => handleChange("companyName", e.target.value)}
                  aria-invalid={Boolean(errors.companyName)}
                />
                {errors.companyName && (
                  <p className="flex items-center gap-1.5 text-xs text-rose-600">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.companyName}</span>
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Group 2: Project Scope */}
          <div className="space-y-4 pt-2 border-t border-[#DCE2EE]">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5F6676]">
              2. Project Scope &amp; Timeline
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="quote-serviceRequired"
                  className="block text-xs font-semibold text-[#2A3348]"
                >
                  Primary Service <span className="text-[#1F6FEB]">*</span>
                </label>
                <Select
                  id="quote-serviceRequired"
                  value={values.serviceRequired}
                  onChange={(e) =>
                    handleChange("serviceRequired", e.target.value)
                  }
                  aria-invalid={Boolean(errors.serviceRequired)}
                >
                  <option value="">Select a service...</option>
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </Select>
                {errors.serviceRequired && (
                  <p className="flex items-center gap-1.5 text-xs text-rose-600">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.serviceRequired}</span>
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="quote-projectType"
                  className="block text-xs font-semibold text-[#2A3348]"
                >
                  Project Type <span className="text-[#1F6FEB]">*</span>
                </label>
                <Select
                  id="quote-projectType"
                  value={values.projectType}
                  onChange={(e) => handleChange("projectType", e.target.value)}
                  aria-invalid={Boolean(errors.projectType)}
                >
                  <option value="">Select project type...</option>
                  {PROJECT_TYPE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </Select>
                {errors.projectType && (
                  <p className="flex items-center gap-1.5 text-xs text-rose-600">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.projectType}</span>
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="quote-projectBudget"
                  className="block text-xs font-semibold text-[#2A3348]"
                >
                  Estimated Budget <span className="text-[#1F6FEB]">*</span>
                </label>
                <Select
                  id="quote-projectBudget"
                  value={values.projectBudget}
                  onChange={(e) => handleChange("projectBudget", e.target.value)}
                  aria-invalid={Boolean(errors.projectBudget)}
                >
                  <option value="">Select budget range...</option>
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </Select>
                {errors.projectBudget && (
                  <p className="flex items-center gap-1.5 text-xs text-rose-600">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.projectBudget}</span>
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="quote-timeline"
                  className="block text-xs font-semibold text-[#2A3348]"
                >
                  Target Timeline <span className="text-[#1F6FEB]">*</span>
                </label>
                <Select
                  id="quote-timeline"
                  value={values.timeline}
                  onChange={(e) => handleChange("timeline", e.target.value)}
                  aria-invalid={Boolean(errors.timeline)}
                >
                  <option value="">Select target timeline...</option>
                  {TIMELINE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </Select>
                {errors.timeline && (
                  <p className="flex items-center gap-1.5 text-xs text-rose-600">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.timeline}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Feature Checkboxes */}
            <div className="space-y-2">
              <span className="block text-xs font-semibold text-[#2A3348]">
                Key Capabilities Needed{" "}
                <span className="text-[#7D8596] font-normal">(Optional)</span>
              </span>
              <div className="flex flex-wrap gap-2">
                {QUOTE_FEATURE_OPTIONS.map((feature) => {
                  const selected = values.features.includes(feature);
                  return (
                    <button
                      key={feature}
                      type="button"
                      onClick={() => toggleFeature(feature)}
                      aria-pressed={selected}
                      className={cn(
                        "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer",
                        selected
                          ? "border-[#1F6FEB] bg-[#DCE9FC] text-[#1E488F] font-semibold"
                          : "border-[#DCE2EE] bg-[#FBFBFE] text-[#5F6676] hover:border-[#1F6FEB]/50 hover:text-[#11182C]"
                      )}
                    >
                      {selected ? "✓ " : ""}
                      {feature}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="quote-referenceUrl"
                  className="block text-xs font-semibold text-[#2A3348]"
                >
                  Existing Site / Reference URL{" "}
                  <span className="text-[#7D8596] font-normal">(Optional)</span>
                </label>
                <Input
                  id="quote-referenceUrl"
                  type="url"
                  placeholder="https://example.com"
                  value={values.referenceUrl}
                  onChange={(e) => handleChange("referenceUrl", e.target.value)}
                  aria-invalid={Boolean(errors.referenceUrl)}
                />
                {errors.referenceUrl && (
                  <p className="flex items-center gap-1.5 text-xs text-rose-600">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.referenceUrl}</span>
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="quote-preferredContactMethod"
                  className="block text-xs font-semibold text-[#2A3348]"
                >
                  Preferred Follow-Up Channel
                </label>
                <Select
                  id="quote-preferredContactMethod"
                  value={values.preferredContactMethod}
                  onChange={(e) =>
                    handleChange("preferredContactMethod", e.target.value)
                  }
                >
                  {PREFERRED_CONTACT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </Select>
              </div>
            </div>
          </div>

          {/* Group 3: Detailed Requirements */}
          <div className="space-y-1.5 pt-2 border-t border-[#DCE2EE]">
            <label
              htmlFor="quote-projectDescription"
              className="block text-xs font-semibold text-[#2A3348]"
            >
              3. Project Goals &amp; Requirements{" "}
              <span className="text-[#1F6FEB]">*</span>
            </label>
            <Textarea
              id="quote-projectDescription"
              className="min-h-[140px]"
              placeholder="Share your goals, user workflows, integrations, or any constraints so our engineers can prepare an accurate proposal..."
              value={values.projectDescription}
              onChange={(e) =>
                handleChange("projectDescription", e.target.value)
              }
              aria-invalid={Boolean(errors.projectDescription)}
            />
            {errors.projectDescription && (
              <p className="flex items-center gap-1.5 text-xs text-rose-600">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.projectDescription}</span>
              </p>
            )}
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <Button
              type="submit"
              variant="gradient"
              size="lg"
              disabled={isSubmitting}
              className="w-full sm:w-auto"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Submitting Quote...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Request Quote</span>
                </>
              )}
            </Button>
            <p className="text-xs text-[#5F6676]">
              Instant reference code issued on submission.{" "}
              <Link href="/status" className="text-[#1F6FEB] hover:underline">
                Track existing request
              </Link>
            </p>
          </div>
        </form>
      )}
    </GlowCard>
  );
}

export function QuoteSection({
  surface = "tint",
}: {
  surface?: "white" | "tint";
}) {
  const processSteps = [
    {
      icon: FileText,
      title: "Share Your Scope",
      description:
        "Outline your goals, preferred timeline, budget range, and target capabilities.",
    },
    {
      icon: Sparkles,
      title: "Engineering Review",
      description:
        "Our technical team evaluates architecture, integrations, and delivery milestones.",
    },
    {
      icon: Clock,
      title: "Tailored Proposal",
      description:
        "Receive a clear roadmap, estimated delivery plan, and next-step consultation.",
    },
  ];

  return (
    <section
      className={cn(
        "relative py-16 sm:py-24",
        surface === "tint" ? "bg-[#EFF3FA]" : "bg-[#FBFBFE]"
      )}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Project Estimation"
            title="Scope Your Build &"
            highlight="Request a Quote."
            description="Give us a quick overview of what you're building and we'll generate a tracked quote request directly in our engineering queue."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Process Overview */}
          <Reveal className="lg:col-span-4 space-y-6">
            <GlowCard className="p-6 sm:p-7 space-y-5">
              <Badge variant="violet" className="font-mono text-[10px] uppercase">
                How It Works
              </Badge>
              <div className="space-y-4">
                {processSteps.map((step, index) => (
                  <div
                    key={step.title}
                    className="flex items-start gap-3.5 rounded-xl bg-[#FBFBFE] border border-[#DCE2EE] p-4"
                  >
                    <div className="h-9 w-9 rounded-full bg-[#DCE9FC] text-[#1F6FEB] flex items-center justify-center shrink-0">
                      <step.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-[#1F6FEB]">
                        Step 0{index + 1}
                      </p>
                      <p className="text-sm font-bold text-[#11182C] mt-0.5">
                        {step.title}
                      </p>
                      <p className="text-xs text-[#5F6676] leading-relaxed mt-1">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-[#EFF3FA] border border-[#DCE2EE] p-4 flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-[#1F6FEB] shrink-0 mt-0.5" />
                <p className="text-xs text-[#5F6676] leading-relaxed">
                  Just have a quick question instead of a full project brief?{" "}
                  <Link
                    href="/contact"
                    className="font-semibold text-[#1F6FEB] hover:underline"
                  >
                    Use the Contact Form
                  </Link>
                  .
                </p>
              </div>
            </GlowCard>
          </Reveal>

          {/* Right: Quote Form */}
          <Reveal delay={0.1} className="lg:col-span-8">
            <Suspense
              fallback={
                <div className="glow-card p-8 text-sm text-[#5F6676]">
                  Loading quote form...
                </div>
              }
            >
              <QuoteFormInner />
            </Suspense>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
