import type { NextRequest } from "next/server";
import { getServiceBySlug } from "@/lib/backend/content-store";
import { jsonNotFound, jsonOk } from "@/lib/backend/http";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const detail = await getServiceBySlug(slug);

  if (!detail) {
    return jsonNotFound("Service", slug);
  }

  return jsonOk(detail);
}
