import { NextRequest, NextResponse } from "next/server";
import { validateContactInput } from "@/lib/inquiries";
import { authorizeAdminRequest } from "@/lib/server/auth";
import { dispatchInquiryNotification } from "@/lib/server/notifications";
import { checkRateLimit, getClientIp } from "@/lib/server/rate-limit";
import {
  createContact,
  getStorageMode,
  listContacts,
} from "@/lib/server/storage";

export async function GET(request: NextRequest) {
  const auth = authorizeAdminRequest(request);
  if (!auth.authorized) {
    return NextResponse.json(
      { success: false, error: auth.message },
      { status: auth.status }
    );
  }

  const { searchParams } = request.nextUrl;
  const result = await listContacts({
    status: searchParams.get("status"),
    search: searchParams.get("search"),
    limit: Number(searchParams.get("limit")) || 50,
    offset: Number(searchParams.get("offset")) || 0,
  });

  return NextResponse.json({
    success: true,
    authMode: auth.mode,
    storageMode: getStorageMode(),
    ...result,
  });
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const rateLimit = checkRateLimit(`contact:${ip}`);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        success: false,
        error: "Too many enquiries sent recently. Please try again shortly.",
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

  const validation = validateContactInput(body);
  if (!validation.success) {
    return NextResponse.json(
      {
        success: false,
        error: "Please correct the highlighted fields.",
        errors: validation.errors,
      },
      { status: 400 }
    );
  }

  // Honeypot trap: silently accept spam without storing or notifying
  if (validation.data.website) {
    return NextResponse.json(
      {
        success: true,
        referenceCode: "NX-C-RECEIVED",
        status: "new",
        createdAt: new Date().toISOString(),
        message: "Enquiry received successfully.",
      },
      { status: 201 }
    );
  }

  try {
    const record = await createContact(validation.data);
    const notification = await dispatchInquiryNotification(record);

    return NextResponse.json(
      {
        success: true,
        id: record.id,
        referenceCode: record.referenceCode,
        status: record.status,
        createdAt: record.createdAt,
        storageMode: getStorageMode(),
        notification,
        data: {
          fullName: record.fullName,
          email: record.email,
          phone: record.phone,
          companyName: record.companyName,
          serviceRequired: record.serviceRequired,
          projectBudget: record.projectBudget,
          projectDescription: record.projectDescription,
        },
        message:
          "Your enquiry has been received. Save your reference code to track progress.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[api/contact] Failed to create contact enquiry:", err);
    return NextResponse.json(
      {
        success: false,
        error: "Unable to save your enquiry right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}
