import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";
import { getServiceSlugs, getSolutionSlugs } from "@/lib/backend/content-store";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.url;
  const [serviceSlugs, solutionSlugs] = await Promise.all([
    getServiceSlugs(),
    getSolutionSlugs(),
  ]);

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/solutions",
    "/technologies",
    "/projects",
    "/team",
    "/contact",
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

  return [...staticRoutes, ...serviceRoutes, ...solutionRoutes];
}
