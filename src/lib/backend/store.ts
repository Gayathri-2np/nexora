import {
  TECHNOLOGIES_DATA,
  type TechCategory,
} from "@/data/technologies";
import {
  PROJECTS_DATA,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import { TEAM_DATA, type TeamMember } from "@/data/team";
import {
  LEARNING_PROGRAMS,
  LEARNING_CATEGORIES,
  type LearningCategory,
  type LearningProgram,
} from "@/data/learning";
import { SITE_CONFIG } from "@/data/site";
import { SERVICES_DATA } from "@/data/services";
import { SOLUTIONS_DATA } from "@/data/solutions";
import { slugify } from "@/lib/utils";

export interface TechnologyItemRecord {
  slug: string;
  name: string;
  role: string;
  shortCode: string;
  categoryId: string;
  categoryName: string;
  categorySubtitle: string;
  accent: TechCategory["accent"];
}

export interface TechnologyCategoryRecord extends TechCategory {
  items: {
    slug: string;
    name: string;
    role: string;
    shortCode: string;
  }[];
}

export { slugify };

function normalizeQuery(value?: string | null): string {
  return (value ?? "").trim().toLowerCase();
}

/* -------------------------------------------------------------------------- */
/*                                TECHNOLOGIES                                */
/* -------------------------------------------------------------------------- */

export function getTechnologyCategories(filters?: {
  category?: string | null;
  q?: string | null;
}): TechnologyCategoryRecord[] {
  const categoryFilter = normalizeQuery(filters?.category);
  const query = normalizeQuery(filters?.q);

  return TECHNOLOGIES_DATA.filter((cat) => {
    if (!categoryFilter || categoryFilter === "all") return true;
    return (
      cat.id.toLowerCase() === categoryFilter ||
      cat.category.toLowerCase() === categoryFilter
    );
  })
    .map((cat) => {
      const items = cat.items
        .map((item) => ({
          ...item,
          slug: slugify(item.name),
        }))
        .filter((item) => {
          if (!query) return true;
          return (
            item.name.toLowerCase().includes(query) ||
            item.role.toLowerCase().includes(query) ||
            item.shortCode.toLowerCase().includes(query) ||
            cat.category.toLowerCase().includes(query)
          );
        });

      return {
        ...cat,
        items,
      };
    })
    .filter((cat) => (query ? cat.items.length > 0 : true));
}

export function getAllTechnologies(): TechnologyItemRecord[] {
  return TECHNOLOGIES_DATA.flatMap((cat) =>
    cat.items.map((item) => ({
      slug: slugify(item.name),
      name: item.name,
      role: item.role,
      shortCode: item.shortCode,
      categoryId: cat.id,
      categoryName: cat.category,
      categorySubtitle: cat.subtitle,
      accent: cat.accent,
    }))
  );
}

export function getTechnologyCategoryById(
  id: string
): TechnologyCategoryRecord | null {
  const normalized = normalizeQuery(id);
  const found = TECHNOLOGIES_DATA.find(
    (cat) => cat.id.toLowerCase() === normalized
  );
  if (!found) return null;
  return {
    ...found,
    items: found.items.map((item) => ({
      ...item,
      slug: slugify(item.name),
    })),
  };
}

export function getTechnologyBySlug(
  slug: string
): TechnologyItemRecord | null {
  const normalized = normalizeQuery(slug);
  return (
    getAllTechnologies().find(
      (tech) =>
        tech.slug === normalized ||
        tech.name.toLowerCase() === normalized
    ) ?? null
  );
}

export function resolveTechnologyRoute(slug: string):
  | {
      kind: "category";
      category: TechnologyCategoryRecord;
      relatedProjects: ProjectItem[];
      relatedLearning: LearningProgram[];
    }
  | {
      kind: "technology";
      technology: TechnologyItemRecord;
      siblingTechnologies: TechnologyItemRecord[];
      relatedProjects: ProjectItem[];
      relatedLearning: LearningProgram[];
    }
  | null {
  const category = getTechnologyCategoryById(slug);
  if (category) {
    const names = new Set(category.items.map((i) => i.name.toLowerCase()));
    const relatedProjects = PROJECTS_DATA.filter((project) =>
      project.techStack.some((t) => names.has(t.toLowerCase()))
    );
    const relatedLearning = LEARNING_PROGRAMS.filter((program) =>
      program.relatedTechnologies.some((t) => names.has(t.toLowerCase()))
    );
    return { kind: "category", category, relatedProjects, relatedLearning };
  }

  const technology = getTechnologyBySlug(slug);
  if (technology) {
    const siblingTechnologies = getAllTechnologies().filter(
      (t) =>
        t.categoryId === technology.categoryId && t.slug !== technology.slug
    );
    const relatedProjects = getRelatedProjectsForTechnology(technology.name);
    const relatedLearning = LEARNING_PROGRAMS.filter((program) =>
      program.relatedTechnologies.some(
        (t) => t.toLowerCase() === technology.name.toLowerCase()
      )
    );
    return {
      kind: "technology",
      technology,
      siblingTechnologies,
      relatedProjects,
      relatedLearning,
    };
  }

  return null;
}

export function getAllTechnologyRouteSlugs(): string[] {
  const categorySlugs = TECHNOLOGIES_DATA.map((cat) => cat.id);
  const techSlugs = getAllTechnologies().map((t) => t.slug);
  return Array.from(new Set([...categorySlugs, ...techSlugs]));
}

/* -------------------------------------------------------------------------- */
/*                                  PROJECTS                                  */
/* -------------------------------------------------------------------------- */

export function getProjectCategories(): ProjectCategory[] {
  return PROJECT_CATEGORIES;
}

export function getProjects(filters?: {
  category?: string | null;
  tech?: string | null;
  q?: string | null;
}): ProjectItem[] {
  const categoryFilter = normalizeQuery(filters?.category);
  const techFilter = normalizeQuery(filters?.tech);
  const query = normalizeQuery(filters?.q);

  return PROJECTS_DATA.filter((project) => {
    if (
      categoryFilter &&
      categoryFilter !== "all" &&
      project.category.toLowerCase() !== categoryFilter &&
      slugify(project.category) !== categoryFilter
    ) {
      return false;
    }

    if (techFilter) {
      const matchesTech = project.techStack.some(
        (t) =>
          t.toLowerCase() === techFilter || slugify(t) === techFilter
      );
      if (!matchesTech) return false;
    }

    if (query) {
      const haystack = [
        project.title,
        project.category,
        project.description,
        project.architectureSummary,
        project.statusLabel,
        ...project.techStack,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }

    return true;
  });
}

export function getProjectById(id: string): ProjectItem | null {
  const normalized = normalizeQuery(id);
  return PROJECTS_DATA.find((p) => p.id.toLowerCase() === normalized) ?? null;
}

export function getRelatedProjectsForTechnology(
  techName: string
): ProjectItem[] {
  const target = normalizeQuery(techName);
  return PROJECTS_DATA.filter((project) =>
    project.techStack.some(
      (t) => t.toLowerCase() === target || slugify(t) === target
    )
  );
}

export function getRelatedTechnologiesForProject(
  project: ProjectItem
): {
  name: string;
  slug: string;
  matched: TechnologyItemRecord | null;
}[] {
  const all = getAllTechnologies();
  return project.techStack.map((techName) => {
    const matched =
      all.find(
        (t) =>
          t.name.toLowerCase() === techName.toLowerCase() ||
          t.slug === slugify(techName)
      ) ?? null;
    return {
      name: techName,
      slug: matched ? matched.slug : slugify(techName),
      matched,
    };
  });
}

/* -------------------------------------------------------------------------- */
/*                                    TEAM                                    */
/* -------------------------------------------------------------------------- */

export function getTeamMembers(filters?: {
  q?: string | null;
}): TeamMember[] {
  const query = normalizeQuery(filters?.q);
  if (!query) return TEAM_DATA;

  return TEAM_DATA.filter(
    (member) =>
      member.name.toLowerCase().includes(query) ||
      member.designation.toLowerCase().includes(query)
  );
}

export function getTeamMemberById(id: string): TeamMember | null {
  const normalized = normalizeQuery(id);
  return (
    TEAM_DATA.find((member) => member.id.toLowerCase() === normalized) ?? null
  );
}

/* -------------------------------------------------------------------------- */
/*                                  LEARNING                                  */
/* -------------------------------------------------------------------------- */

export function getLearningCategories(): LearningCategory[] {
  return LEARNING_CATEGORIES;
}

export function getLearningPlatformInfo() {
  return SITE_CONFIG.learningPlatform;
}

export function getLearningPrograms(filters?: {
  category?: string | null;
  q?: string | null;
}): LearningProgram[] {
  const categoryFilter = normalizeQuery(filters?.category);
  const query = normalizeQuery(filters?.q);

  return LEARNING_PROGRAMS.filter((program) => {
    if (
      categoryFilter &&
      categoryFilter !== "all" &&
      program.category.toLowerCase() !== categoryFilter &&
      slugify(program.category) !== categoryFilter
    ) {
      return false;
    }

    if (query) {
      const haystack = [
        program.title,
        program.category,
        program.summary,
        program.description,
        ...program.focusAreas,
        ...program.relatedTechnologies,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }

    return true;
  });
}

export function getLearningProgramBySlug(
  slug: string
): LearningProgram | null {
  const normalized = normalizeQuery(slug);
  return (
    LEARNING_PROGRAMS.find((p) => p.slug.toLowerCase() === normalized) ?? null
  );
}

export function getRelatedProjectsForLearning(
  program: LearningProgram
): ProjectItem[] {
  const ids = new Set(program.relatedProjectIds);
  return PROJECTS_DATA.filter((project) => ids.has(project.id));
}

export function getRelatedLearningForProject(
  projectId: string
): LearningProgram[] {
  return LEARNING_PROGRAMS.filter((program) =>
    program.relatedProjectIds.includes(projectId)
  );
}

export function getRelatedTechnologiesForLearning(
  program: LearningProgram
): TechnologyItemRecord[] {
  const names = new Set(program.relatedTechnologies.map((n) => n.toLowerCase()));
  return getAllTechnologies().filter((tech) =>
    names.has(tech.name.toLowerCase())
  );
}

/* -------------------------------------------------------------------------- */
/*                                  OVERVIEW                                  */
/* -------------------------------------------------------------------------- */

export function getBackendOverview() {
  const technologies = getAllTechnologies();
  return {
    name: SITE_CONFIG.name,
    tagline: SITE_CONFIG.tagline,
    counts: {
      services: SERVICES_DATA.length,
      solutions: SOLUTIONS_DATA.length,
      technologyCategories: TECHNOLOGIES_DATA.length,
      technologies: technologies.length,
      projects: PROJECTS_DATA.length,
      teamMembers: TEAM_DATA.length,
      learningPrograms: LEARNING_PROGRAMS.length,
    },
    routes: {
      pages: {
        home: "/",
        about: "/about",
        services: "/services",
        serviceDetail: "/services/[slug]",
        solutions: "/solutions",
        solutionDetail: "/solutions/[slug]",
        technologies: "/technologies",
        technologyDetail: "/technologies/[slug]",
        projects: "/projects",
        projectDetail: "/projects/[id]",
        team: "/team",
        teamDetail: "/team/[id]",
        learning: "/learning",
        learningDetail: "/learning/[slug]",
        contact: "/contact",
        quote: "/quote",
        status: "/status",
      },
      api: {
        directory: "/api",
        health: "/api/health",
        overview: "/api/overview",
        home: "/api/home",
        about: "/api/about",
        services: "/api/services",
        serviceDetail: "/api/services/[slug]",
        solutions: "/api/solutions",
        solutionDetail: "/api/solutions/[slug]",
        technologies: "/api/technologies",
        technologyDetail: "/api/technologies/[slug]",
        projects: "/api/projects",
        projectDetail: "/api/projects/[id]",
        team: "/api/team",
        teamDetail: "/api/team/[id]",
        learning: "/api/learning",
        learningDetail: "/api/learning/[slug]",
        contact: "/api/contact",
        contactDetail: "/api/contact/[id]",
        quotes: "/api/quotes",
        quoteDetail: "/api/quotes/[id]",
        inquiries: "/api/inquiries",
        inquiryStatus: "/api/inquiries/status",
      },
    },
  };
}
