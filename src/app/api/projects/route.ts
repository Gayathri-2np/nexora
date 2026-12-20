import type { NextRequest } from "next/server";
import { apiOk } from "@/lib/backend/http";
import {
  getProjectCategories,
  getProjects,
  getRelatedTechnologiesForProject,
} from "@/lib/backend/store";

export async function GET(request: NextRequest) {
  const category = request.nextUrl.searchParams.get("category");
  const tech = request.nextUrl.searchParams.get("tech");
  const q = request.nextUrl.searchParams.get("q");

  const projects = getProjects({ category, tech, q }).map((project) => ({
    ...project,
    technologies: getRelatedTechnologiesForProject(project).map((t) => ({
      name: t.name,
      slug: t.slug,
    })),
  }));

  return apiOk(
    {
      categories: getProjectCategories(),
      projects,
    },
    {
      category: category ?? "All",
      tech: tech ?? "",
      query: q ?? "",
      count: projects.length,
    }
  );
}
