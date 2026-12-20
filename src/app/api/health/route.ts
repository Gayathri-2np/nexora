import { NextResponse } from "next/server";
import { getNotificationConfigStatus } from "@/lib/server/notifications";
import { getStorageMode } from "@/lib/server/storage";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "nexora-api",
    timestamp: new Date().toISOString(),
    storageMode: getStorageMode(),
    notifications: getNotificationConfigStatus(),
    routes: [
      "GET /api/health",
      "POST /api/contact",
      "GET /api/contact (admin)",
      "GET|PATCH|DELETE /api/contact/[id] (admin)",
      "POST /api/quotes",
      "GET /api/quotes (admin)",
      "GET|PATCH|DELETE /api/quotes/[id] (admin)",
      "GET /api/inquiries (admin)",
      "POST /api/inquiries/status",
    ],
  });
}
