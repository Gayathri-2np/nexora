import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";
import { getServiceSlugs, getSolutionSlugs } from "@/lib/backend/content-store";
import {
  getAllTechnologyRouteSlugs,
  getLearningPrograms,
  getProjects,
  getTeamMembers,
} from "@/lib/backend/store";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.url;
  const [serviceSlugs, solutionSlugs] = await Promise.all([
    getServiceSlugs(),
    getSolutionSlugs(),
  ]);

  const technologySlugs = getAllTechnologyRouteSlugs();
  const projectIds = getProjects().map((p) => p.id);
  const teamIds = getTeamMembers().map((m) => m.id);
  const learningSlugs = getLearningPrograms().map((p) => p.slug);

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/solutions",
    "/technologies",
    "/projects",
    "/team",
    "/learning",
    "/contact",
    "/quote",
    "/status",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const serviceRoutes = serviceSlugs.map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const solutionRoutes = solutionSlugs.map((slug) => ({
    url: `${baseUrl}/solutions/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const technologyRoutes = technologySlugs.map((slug) => ({
    url: `${baseUrl}/technologies/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const projectRoutes = projectIds.map((id) => ({
    url: `${baseUrl}/projects/${id}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const teamRoutes = teamIds.map((id) => ({
    url: `${baseUrl}/team/${id}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const learningRoutes = learningSlugs.map((slug) => ({
    url: `${baseUrl}/learning/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...solutionRoutes,
    ...technologyRoutes,
    ...projectRoutes,
    ...teamRoutes,
    ...learningRoutes,
  ];
}
