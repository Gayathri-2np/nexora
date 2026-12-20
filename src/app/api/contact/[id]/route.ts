import { NextRequest, NextResponse } from "next/server";
import { validateStatusUpdate } from "@/lib/inquiries";
import { authorizeAdminRequest } from "@/lib/server/auth";
import {
  deleteContact,
  getContactByIdOrRef,
  updateContact,
} from "@/lib/server/storage";

export async function GET(
  request: NextRequest,
  ctx: RouteContext<"/api/contact/[id]">
) {
  const auth = authorizeAdminRequest(request);
  if (!auth.authorized) {
    return NextResponse.json(
      { success: false, error: auth.message },
      { status: auth.status }
    );
  }

  const { id } = await ctx.params;
  const record = await getContactByIdOrRef(id);
  if (!record) {
    return NextResponse.json(
      { success: false, error: "Contact enquiry not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, data: record });
}

export async function PATCH(
  request: NextRequest,
  ctx: RouteContext<"/api/contact/[id]">
) {
  const auth = authorizeAdminRequest(request);
  if (!auth.authorized) {
    return NextResponse.json(
      { success: false, error: auth.message },
      { status: auth.status }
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

  const validation = validateStatusUpdate(body);
  if (!validation.success) {
    return NextResponse.json(
      {
        success: false,
        error: "Invalid update payload.",
        errors: validation.errors,
      },
      { status: 400 }
    );
  }

  const { id } = await ctx.params;
  const updated = await updateContact(id, validation.data);
  if (!updated) {
    return NextResponse.json(
      { success: false, error: "Contact enquiry not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, data: updated });
}

export async function DELETE(
  request: NextRequest,
  ctx: RouteContext<"/api/contact/[id]">
) {
  const auth = authorizeAdminRequest(request);
  if (!auth.authorized) {
    return NextResponse.json(
      { success: false, error: auth.message },
      { status: auth.status }
    );
  }

  const { id } = await ctx.params;
  const deleted = await deleteContact(id);
  if (!deleted) {
    return NextResponse.json(
      { success: false, error: "Contact enquiry not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, deleted: true });
}
