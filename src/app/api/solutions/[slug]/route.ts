import type { NextRequest } from "next/server";
import { getSolutionBySlug } from "@/lib/backend/content-store";
import { jsonNotFound, jsonOk } from "@/lib/backend/http";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const detail = await getSolutionBySlug(slug);

  if (!detail) {
    return jsonNotFound("Solution", slug);
  }

  return jsonOk(detail);
}
