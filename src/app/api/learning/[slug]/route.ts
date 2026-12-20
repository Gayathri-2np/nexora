import type { NextRequest } from "next/server";
import { apiError, apiOk } from "@/lib/backend/http";
import {
  getLearningProgramBySlug,
  getLearningPrograms,
  getRelatedProjectsForLearning,
  getRelatedTechnologiesForLearning,
} from "@/lib/backend/store";

export async function generateStaticParams() {
  return getLearningPrograms().map((program) => ({ slug: program.slug }));
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const program = getLearningProgramBySlug(decodeURIComponent(slug));

  if (!program) {
    return apiError(
      "LEARNING_PROGRAM_NOT_FOUND",
      `No learning program found for "${slug}".`,
      404
    );
  }

  return apiOk({
    program,
    relatedProjects: getRelatedProjectsForLearning(program),
    relatedTechnologies: getRelatedTechnologiesForLearning(program),
  });
}
