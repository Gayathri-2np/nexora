import type { NextRequest } from "next/server";
import { getServicesData } from "@/lib/backend/content-store";
import { jsonBadRequest, jsonOk, parseAccentParam } from "@/lib/backend/http";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const accentParam = parseAccentParam(searchParams.get("accent"));
  if (accentParam.error) {
    return jsonBadRequest(accentParam.error);
  }

  const q = searchParams.get("q")?.trim() || undefined;
  const data = await getServicesData({
    accent: accentParam.value,
    q,
  });

  return jsonOk(data, {
    count: data.services.length,
    filters: {
      accent: accentParam.value,
      q,
    },
  });
}
