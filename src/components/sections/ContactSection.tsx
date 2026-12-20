"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Info,
  RotateCcw,
  Loader2,
  Copy,
  Check,
  ArrowRight,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import {
  SERVICE_OPTIONS,
  BUDGET_OPTIONS,
  INQUIRY_STATUS_LABELS,
  matchOption,
  validateContactInput,
  type ContactSubmissionInput,
  type InquiryStatus,
} from "@/lib/inquiries";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input, Textarea, Select } from "@/components/ui/form-controls";
import { Badge } from "@/components/ui/badge";
import { GlowCard } from "@/components/ui/glow-card";
import { cn } from "@/lib/utils";

type FormErrors = Partial<Record<string, string>>;

interface SubmittedContactResult {
  referenceCode: string;
  status: InquiryStatus;
  createdAt: string;
  data: Omit<ContactSubmissionInput, "website">;
}

const INITIAL_FORM: ContactSubmissionInput = {
  fullName: "",
  email: "",
  phone: "",
  companyName: "",
  serviceRequired: "",
  projectBudget: "",
  projectDescription: "",
  website: "",
};

function ContactFormInner() {
  const searchParams = useSearchParams();
  const prefilledParam = searchParams.get("service") ?? "";
  const matchedService = matchOption(prefilledParam, SERVICE_OPTIONS);

  return (
    <ContactFormBody
      key={matchedService || "default"}
      initialService={matchedService}
    />
  );
}

function ContactFormBody({ initialService }: { initialService: string }) {
  const [values, setValues] = useState<ContactSubmissionInput>({
    ...INITIAL_FORM,
    serviceRequired: initialService,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedContactResult | null>(
    null
  );

  const handleChange = (field: keyof ContactSubmissionInput, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) setSubmitError(null);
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

    const validation = validateContactInput(values);
    if (!validation.success) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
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
        data?: Omit<ContactSubmissionInput, "website">;
      };

      if (!response.ok || !payload.success) {
        if (payload.errors) {
          setErrors(payload.errors);
        }
        setSubmitError(
          payload.error ||
            "Could not submit your enquiry right now. Please try again."
        );
        return;
      }

      setSubmitted({
        referenceCode: payload.referenceCode ?? "NX-C-RECEIVED",
        status: payload.status ?? "new",
        createdAt: payload.createdAt ?? new Date().toISOString(),
        data: payload.data ?? {
          fullName: values.fullName,
          email: values.email,
          phone: values.phone,
          companyName: values.companyName,
          serviceRequired: values.serviceRequired,
          projectBudget: values.projectBudget,
          projectDescription: values.projectDescription,
        },
      });
    } catch {
      setSubmitError(
        "Network error while sending your enquiry. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setValues(INITIAL_FORM);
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
                Enquiry Received
              </Badge>
              <Badge variant="violet" className="font-mono uppercase text-[11px]">
                Status: {INQUIRY_STATUS_LABELS[submitted.status]}
              </Badge>
            </div>
            <h3 className="font-display text-2xl font-bold text-[#11182C]">
              Thank You, {submitted.data.fullName}.
            </h3>
            <p className="text-sm text-[#5F6676] leading-relaxed">
              Your project enquiry has been saved securely. Keep your reference
              code handy to check the status anytime with your email address.
            </p>
          </div>

          <div className="rounded-xl bg-[#EFF3FA] border border-[#1F6FEB]/25 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-[#5F6676]">
                Your Enquiry Reference Code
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
              <span className="text-[#5F6676]">Full Name</span>
              <span className="text-[#11182C] font-semibold text-right">
                {submitted.data.fullName}
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#DCE2EE] pb-2">
              <span className="text-[#5F6676]">Email</span>
              <span className="text-[#11182C] font-semibold text-right">
                {submitted.data.email}
              </span>
            </div>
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
            <div className="flex justify-between gap-4">
              <span className="text-[#5F6676]">Budget Range</span>
              <span className="text-[#11182C] font-semibold text-right">
                {submitted.data.projectBudget}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/status?ref=${encodeURIComponent(submitted.referenceCode)}&email=${encodeURIComponent(submitted.data.email)}`}
              className={cn(
                buttonVariants({ variant: "gradient", size: "default" })
              )}
            >
              <span>Track Enquiry Status</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Button type="button" variant="outline" onClick={handleReset}>
              <RotateCcw className="w-4 h-4" />
              <span>Submit Another Enquiry</span>
            </Button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          suppressHydrationWarning
          className="space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#DCE2EE]">
            <h3 className="font-display text-xl font-bold text-[#11182C]">
              Project Enquiry Form
            </h3>
            <Link
              href="/quote"
              className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1F6FEB] hover:underline"
            >
              Need a detailed quote? →
            </Link>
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
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={values.website}
              onChange={(e) => handleChange("website", e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div className="space-y-1.5">
              <label
                htmlFor="fullName"
                className="block text-xs font-semibold text-[#2A3348]"
              >
                Full Name <span className="text-[#1F6FEB]">*</span>
              </label>
              <Input
                id="fullName"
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

            {/* Email Address */}
            <div className="space-y-1.5">
              <label
                htmlFor="email"
                className="block text-xs font-semibold text-[#2A3348]"
              >
                Email Address <span className="text-[#1F6FEB]">*</span>
              </label>
              <Input
                id="email"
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

            {/* Phone Number */}
            <div className="space-y-1.5">
              <label
                htmlFor="phone"
                className="block text-xs font-semibold text-[#2A3348]"
              >
                Phone Number <span className="text-[#1F6FEB]">*</span>
              </label>
              <Input
                id="phone"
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

            {/* Company Name */}
            <div className="space-y-1.5">
              <label
                htmlFor="companyName"
                className="block text-xs font-semibold text-[#2A3348]"
              >
                Company Name <span className="text-[#1F6FEB]">*</span>
              </label>
              <Input
                id="companyName"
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

            {/* Service Required */}
            <div className="space-y-1.5">
              <label
                htmlFor="serviceRequired"
                className="block text-xs font-semibold text-[#2A3348]"
              >
                Service Required <span className="text-[#1F6FEB]">*</span>
              </label>
              <Select
                id="serviceRequired"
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

            {/* Project Budget */}
            <div className="space-y-1.5">
              <label
                htmlFor="projectBudget"
                className="block text-xs font-semibold text-[#2A3348]"
              >
                Project Budget <span className="text-[#1F6FEB]">*</span>
              </label>
              <Select
                id="projectBudget"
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
          </div>

          {/* Project Description */}
          <div className="space-y-1.5">
            <label
              htmlFor="projectDescription"
              className="block text-xs font-semibold text-[#2A3348]"
            >
              Project Description <span className="text-[#1F6FEB]">*</span>
            </label>
            <Textarea
              id="projectDescription"
              placeholder="Outline your software goals, target users, timeline, or technical requirements..."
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
                  <span>Sending Enquiry...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Enquiry</span>
                </>
              )}
            </Button>
            <p className="text-xs text-[#5F6676]">
              Instant reference code issued on submission.{" "}
              <Link href="/status" className="text-[#1F6FEB] hover:underline">
                Track existing enquiry
              </Link>
            </p>
          </div>
        </form>
      )}
    </GlowCard>
  );
}

export function ContactSection({
  surface = "tint",
}: {
  surface?: "white" | "tint";
}) {
  const { referenceContact } = SITE_CONFIG;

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
            eyebrow="Contact NEXORA"
            title="Let's Build Something"
            highlight="Extraordinary."
            description="Have an idea or a project in mind? Let's discuss how NEXORA can turn your vision into a powerful digital solution."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Reference Contact Information */}
          <Reveal className="lg:col-span-5 space-y-6">
            <GlowCard className="p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <Badge variant="violet" className="font-mono text-[10px] uppercase">
                  Configurable Reference Info
                </Badge>
                <h3 className="font-display text-xl font-bold text-[#11182C]">
                  Associated Platform Reference Details
                </h3>
                <p className="text-xs sm:text-sm text-[#5F6676] leading-relaxed">
                  These details originate from the associated NextGen Learners
                  platform and are marked for official NEXORA corporate
                  verification before production launch.
                </p>
              </div>

              <div className="space-y-3.5">
                <div className="flex items-start gap-3.5 rounded-xl bg-[#FBFBFE] border border-[#DCE2EE] p-4">
                  <div className="h-10 w-10 rounded-full bg-[#DCE9FC] text-[#1F6FEB] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#5F6676]">
                      Reference Phone
                    </p>
                    <p className="text-sm font-semibold text-[#11182C] mt-0.5">
                      {referenceContact.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl bg-[#FBFBFE] border border-[#DCE2EE] p-4">
                  <div className="h-10 w-10 rounded-full bg-[#DCE9FC] text-[#1F6FEB] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#5F6676]">
                      Reference Email
                    </p>
                    <a
                      href={`mailto:${referenceContact.email}`}
                      className="text-sm font-semibold text-[#11182C] hover:text-[#1F6FEB] transition-colors mt-0.5 inline-block"
                    >
                      {referenceContact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl bg-[#FBFBFE] border border-[#DCE2EE] p-4">
                  <div className="h-10 w-10 rounded-full bg-[#EFE8FD] text-[#7638E8] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#5F6676]">
                      Reference Location
                    </p>
                    <p className="text-sm font-semibold text-[#11182C] mt-0.5">
                      {referenceContact.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-[#EFF3FA] border border-[#DCE2EE] p-4 flex items-start gap-3">
                <Info className="w-4 h-4 text-[#1F6FEB] shrink-0 mt-0.5" />
                <p className="text-xs text-[#5F6676] leading-relaxed">
                  Status:{" "}
                  <span className="text-[#11182C] font-semibold">
                    {referenceContact.sourceLabel}
                  </span>
                  . Update values in{" "}
                  <code className="text-[#1F6FEB] font-mono">src/data/site.ts</code>{" "}
                  when NEXORA corporate channels are finalized.
                </p>
              </div>
            </GlowCard>
          </Reveal>

          {/* Right: Enquiry Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="glow-card p-8 text-sm text-[#5F6676]">
                  Loading contact form...
                </div>
              }
            >
              <ContactFormInner />
            </Suspense>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
