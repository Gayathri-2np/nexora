import { NextRequest, NextResponse } from "next/server";
import { authorizeAdminRequest } from "@/lib/server/auth";
import {
  getSubmissionsSummary,
  listContacts,
  listQuotes,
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
  const status = searchParams.get("status");
  const search = searchParams.get("search");
  const type = searchParams.get("type")?.trim().toLowerCase();
  const limit = Number(searchParams.get("limit")) || 50;
  const offset = Number(searchParams.get("offset")) || 0;

  const [contactsResult, quotesResult, summary] = await Promise.all([
    type === "quote"
      ? Promise.resolve({ items: [], total: 0, limit, offset, summary: null })
      : listContacts({ status, search, limit, offset }),
    type === "contact"
      ? Promise.resolve({ items: [], total: 0, limit, offset, summary: null })
      : listQuotes({ status, search, limit, offset }),
    getSubmissionsSummary(),
  ]);

  return NextResponse.json({
    success: true,
    authMode: auth.mode,
    summary,
    contacts: contactsResult.items,
    quotes: quotesResult.items,
  });
}
