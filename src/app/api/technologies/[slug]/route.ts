import type { NextRequest } from "next/server";
import { apiError, apiOk } from "@/lib/backend/http";
import {
  getAllTechnologyRouteSlugs,
  resolveTechnologyRoute,
} from "@/lib/backend/store";

export async function generateStaticParams() {
  return getAllTechnologyRouteSlugs().map((slug) => ({ slug }));
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const resolved = resolveTechnologyRoute(decodeURIComponent(slug));

  if (!resolved) {
    return apiError(
      "TECHNOLOGY_NOT_FOUND",
      `No technology or category found for "${slug}".`,
      404
    );
  }

  return apiOk(resolved, {
    slug,
    kind: resolved.kind,
  });
}
