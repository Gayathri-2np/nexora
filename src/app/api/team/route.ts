import type { NextRequest } from "next/server";
import { apiOk } from "@/lib/backend/http";
import { getTeamMembers } from "@/lib/backend/store";

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q");
  const members = getTeamMembers({ q });

  return apiOk(
    {
      members,
    },
    {
      query: q ?? "",
      count: members.length,
      totalMembers: getTeamMembers().length,
    }
  );
}
