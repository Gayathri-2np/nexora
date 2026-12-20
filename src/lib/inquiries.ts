export const SERVICE_OPTIONS = [
  "Software Development",
  "IT Services",
  "Events & Innovation",
  "AI & Emerging Technologies",
  "Business Websites",
  "Web Applications",
  "Learning Management Systems",
  "Custom Enterprise Software",
  "AI-Powered Applications",
  "Business Automation Systems",
] as const;

export const BUDGET_OPTIONS = [
  "Under $2,500 (Discovery / MVP)",
  "$2,500 – $7,500 (Standard Web / App)",
  "$7,500 – $20,000 (Custom Platform / AI)",
  "$20,000+ (Enterprise Architecture)",
  "To Be Discussed",
] as const;

export const TIMELINE_OPTIONS = [
  "ASAP (Under 1 month)",
  "1–2 Months",
  "3–4 Months",
  "4–6 Months",
  "6+ Months / Ongoing",
  "Flexible",
] as const;

export const PROJECT_TYPE_OPTIONS = [
  "New Build / MVP",
  "Redesign / Modernization",
  "Custom Feature / Integration",
  "AI / Automation Upgrade",
  "Consulting & Architecture",
  "Dedicated Support / Retainer",
] as const;

export const QUOTE_FEATURE_OPTIONS = [
  "Responsive UI / UX Design",
  "Admin Dashboard & Analytics",
  "User Authentication & Roles",
  "Third-Party API / Payment Integration",
  "AI / LLM Assistant or Automation",
  "Cloud Deployment & CI/CD",
  "SEO & Performance Optimization",
  "Maintenance & Post-Launch Support",
] as const;

export const PREFERRED_CONTACT_OPTIONS = [
  "Email",
  "Phone Call",
  "Video Call",
] as const;

export const INQUIRY_STATUSES = [
  "new",
  "in_review",
  "quoted",
  "closed",
] as const;

export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];
export type InquiryType = "contact" | "quote";

export const INQUIRY_STATUS_LABELS: Record<InquiryStatus, string> = {
  new: "New",
  in_review: "In Review",
  quoted: "Quoted",
  closed: "Closed",
};

export interface ContactSubmissionInput {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  serviceRequired: string;
  projectBudget: string;
  projectDescription: string;
  website?: string;
}

export interface QuoteSubmissionInput extends ContactSubmissionInput {
  projectType: string;
  timeline: string;
  features: string[];
  referenceUrl: string;
  preferredContactMethod: string;
}

export interface ContactRecord {
  id: string;
  referenceCode: string;
  type: "contact";
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  serviceRequired: string;
  projectBudget: string;
  projectDescription: string;
  status: InquiryStatus;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface QuoteRecord {
  id: string;
  referenceCode: string;
  type: "quote";
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  serviceRequired: string;
  projectType: string;
  projectBudget: string;
  timeline: string;
  features: string[];
  referenceUrl: string;
  preferredContactMethod: string;
  projectDescription: string;
  status: InquiryStatus;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export type ValidationResult<T> =
  | { success: true; data: T }
  | { success: false; errors: Record<string, string> };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CONTROL_CHAR_REGEX = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

function cleanString(value: unknown, maxLength = 2000): string {
  if (typeof value !== "string") return "";
  return value.replace(CONTROL_CHAR_REGEX, "").trim().slice(0, maxLength);
}

export function matchOption(
  value: string,
  options: readonly string[]
): string {
  const normalized = value.trim().toLowerCase();
  if (!normalized) return "";
  return options.find((opt) => opt.toLowerCase() === normalized) ?? "";
}

export function validateContactInput(
  raw: unknown
): ValidationResult<ContactSubmissionInput> {
  const input =
    raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const errors: Record<string, string> = {};

  const fullName = cleanString(input.fullName, 120);
  const email = cleanString(input.email, 160).toLowerCase();
  const phone = cleanString(input.phone, 40);
  const companyName = cleanString(input.companyName, 160);
  const serviceRequired = cleanString(input.serviceRequired, 120);
  const projectBudget = cleanString(input.projectBudget, 120);
  const projectDescription = cleanString(input.projectDescription, 3000);
  const website = cleanString(input.website, 200);

  if (!fullName || fullName.length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  const phoneDigits = phone.replace(/[^\d]/g, "");
  if (!phone || phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = "Please enter a valid phone number (7–15 digits).";
  }

  if (!companyName || companyName.length < 2) {
    errors.companyName = "Please enter your company or organization name.";
  }

  const matchedService = matchOption(serviceRequired, SERVICE_OPTIONS);
  if (!matchedService) {
    errors.serviceRequired = "Please select a valid service from the list.";
  }

  const matchedBudget = matchOption(projectBudget, BUDGET_OPTIONS);
  if (!matchedBudget) {
    errors.projectBudget = "Please select a valid estimated project budget.";
  }

  if (!projectDescription || projectDescription.length < 15) {
    errors.projectDescription =
      "Please describe your project requirements (at least 15 characters).";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: {
      fullName,
      email,
      phone,
      companyName,
      serviceRequired: matchedService,
      projectBudget: matchedBudget,
      projectDescription,
      website,
    },
  };
}

export function validateQuoteInput(
  raw: unknown
): ValidationResult<QuoteSubmissionInput> {
  const baseResult = validateContactInput(raw);
  const input =
    raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const errors: Record<string, string> = baseResult.success
    ? {}
    : { ...baseResult.errors };

  const projectTypeRaw = cleanString(input.projectType, 120);
  const timelineRaw = cleanString(input.timeline, 120);
  const preferredContactRaw = cleanString(input.preferredContactMethod, 60);
  const referenceUrlRaw = cleanString(input.referenceUrl, 500);

  const matchedProjectType = matchOption(projectTypeRaw, PROJECT_TYPE_OPTIONS);
  if (!matchedProjectType) {
    errors.projectType = "Please select a project type.";
  }

  const matchedTimeline = matchOption(timelineRaw, TIMELINE_OPTIONS);
  if (!matchedTimeline) {
    errors.timeline = "Please select a target timeline.";
  }

  const matchedContactMethod =
    matchOption(preferredContactRaw, PREFERRED_CONTACT_OPTIONS) || "Email";

  let normalizedUrl = "";
  if (referenceUrlRaw) {
    try {
      const parsed = new URL(
        /^https?:\/\//i.test(referenceUrlRaw)
          ? referenceUrlRaw
          : `https://${referenceUrlRaw}`
      );
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        errors.referenceUrl = "Reference URL must use http or https.";
      } else {
        normalizedUrl = parsed.toString();
      }
    } catch {
      errors.referenceUrl = "Please enter a valid website URL.";
    }
  }

  const allowedFeatures = new Set<string>(QUOTE_FEATURE_OPTIONS);
  const features = Array.isArray(input.features)
    ? Array.from(
        new Set(
          input.features
            .map((item) => cleanString(item, 120))
            .filter((item) => allowedFeatures.has(item))
        )
      )
    : [];

  if (Object.keys(errors).length > 0 || !baseResult.success) {
    return { success: false, errors };
  }

  return {
    success: true,
    data: {
      ...baseResult.data,
      projectType: matchedProjectType,
      timeline: matchedTimeline,
      features,
      referenceUrl: normalizedUrl,
      preferredContactMethod: matchedContactMethod,
    },
  };
}

export function validateStatusUpdate(raw: unknown): ValidationResult<{
  status?: InquiryStatus;
  notes?: string;
}> {
  const input =
    raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const errors: Record<string, string> = {};
  const result: { status?: InquiryStatus; notes?: string } = {};

  if ("status" in input && input.status !== undefined) {
    const status = cleanString(input.status, 40) as InquiryStatus;
    if (!INQUIRY_STATUSES.includes(status)) {
      errors.status = `Status must be one of: ${INQUIRY_STATUSES.join(", ")}.`;
    } else {
      result.status = status;
    }
  }

  if ("notes" in input && input.notes !== undefined) {
    if (typeof input.notes !== "string") {
      errors.notes = "Notes must be text.";
    } else {
      result.notes = cleanString(input.notes, 2000);
    }
  }

  if (result.status === undefined && result.notes === undefined) {
    errors.body = "Provide at least a status or notes field to update.";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors };
  }

  return { success: true, data: result };
}
