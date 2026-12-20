import type { NextRequest } from "next/server";
import { apiError, apiOk } from "@/lib/backend/http";
import { getTeamMemberById, getTeamMembers } from "@/lib/backend/store";

export async function generateStaticParams() {
  return getTeamMembers().map((member) => ({ id: member.id }));
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const member = getTeamMemberById(decodeURIComponent(id));

  if (!member) {
    return apiError(
      "TEAM_MEMBER_NOT_FOUND",
      `No team member found with id "${id}".`,
      404
    );
  }

  return apiOk({
    member,
  });
}
