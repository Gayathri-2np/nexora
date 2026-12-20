import type { NextRequest } from "next/server";
import { apiOk } from "@/lib/backend/http";
import {
  getLearningCategories,
  getLearningPlatformInfo,
  getLearningPrograms,
} from "@/lib/backend/store";

export async function GET(request: NextRequest) {
  const category =
    request.nextUrl.searchParams.get("category") ??
    request.nextUrl.searchParams.get("track");
  const q = request.nextUrl.searchParams.get("q");

  const programs = getLearningPrograms({ category, q });

  return apiOk(
    {
      platform: getLearningPlatformInfo(),
      categories: getLearningCategories(),
      programs,
    },
    {
      category: category ?? "All",
      query: q ?? "",
      count: programs.length,
    }
  );
}
