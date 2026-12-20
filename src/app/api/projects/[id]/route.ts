import type { NextRequest } from "next/server";
import { apiError, apiOk } from "@/lib/backend/http";
import {
  getProjectById,
  getProjects,
  getRelatedLearningForProject,
  getRelatedTechnologiesForProject,
} from "@/lib/backend/store";

export async function generateStaticParams() {
  return getProjects().map((project) => ({ id: project.id }));
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const project = getProjectById(decodeURIComponent(id));

  if (!project) {
    return apiError(
      "PROJECT_NOT_FOUND",
      `No project found with id "${id}".`,
      404
    );
  }

  return apiOk({
    project,
    technologies: getRelatedTechnologiesForProject(project),
    relatedLearning: getRelatedLearningForProject(project.id),
  });
}
