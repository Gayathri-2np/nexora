import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/server/rate-limit";
import { lookupInquiryStatus } from "@/lib/server/storage";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const rateLimit = checkRateLimit(`status:${ip}`, 25, 10 * 60 * 1000);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        success: false,
        error: "Too many lookup attempts. Please wait a few minutes.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const input =
    body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const referenceCode =
    typeof input.referenceCode === "string" ? input.referenceCode.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim() : "";

  const errors: Record<string, string> = {};
  if (!referenceCode || referenceCode.length < 5) {
    errors.referenceCode = "Please enter your reference code (e.g. NX-Q-1A2B3C).";
  }
  if (!email || !EMAIL_REGEX.test(email)) {
    errors.email = "Please enter the email address used for the submission.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { success: false, error: "Please check your lookup details.", errors },
      { status: 400 }
    );
  }

  const match = await lookupInquiryStatus(referenceCode, email);
  if (!match) {
    return NextResponse.json(
      {
        success: false,
        error:
          "No enquiry or quote matched that reference code and email address.",
      },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    data: match,
  });
}
