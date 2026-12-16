export type ProjectCategory =
  | "All"
  | "Websites"
  | "Web Applications"
  | "Software Solutions"
  | "AI Projects";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  architectureSummary: string;
  techStack: string[];
  image: string;
  externalUrl?: string;
  statusLabel: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Websites",
  "Web Applications",
  "Software Solutions",
  "AI Projects",
];

// Uses verified associated platform info & NEXORA architecture showcases
// without inventing client names, testimonials, or unverified metrics.
export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "nextgen-learners-platform",
    title: "NextGen Learners Web Platform",
    category: "Websites",
    description:
      "Associated technology education and Generative AI learning platform featuring structured program pathways, technical workshop discovery, and responsive web presentation.",
    architectureSummary:
      "Modern React & Next.js web interface built for clear curriculum navigation, responsive multi-device access, and direct learner engagement.",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase"],
    image: "/images/projects/nextgen-learners-preview.png",
    externalUrl: "https://www.next-genlearners.com/",
    statusLabel: "Associated Ecosystem Platform",
  },
  {
    id: "nexora-cloud-workspace",
    title: "NEXORA Operations Web Application",
    category: "Web Applications",
    description:
      "Modular browser-based workspace concept for managing project milestones, sprint deliverables, and engineering pipeline status in one dark-mode interface.",
    architectureSummary:
      "Component-driven React dashboard architecture with structured state flows, interactive filtering, and responsive table/card layouts.",
    techStack: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    image: "/projects/project-webapp.svg",
    statusLabel: "NEXORA Architecture Showcase",
  },
  {
    id: "nexora-lms-enterprise",
    title: "Modular LMS & Cohort Core",
    category: "Software Solutions",
    description:
      "Custom software blueprint for Learning Management Systems supporting structured course tracks, practical project submissions, and administrative workflows.",
    architectureSummary:
      "Role-aware software foundation built to unify course delivery, technical evaluations, and automated cohort administration.",
    techStack: ["Next.js", "Express.js", "MongoDB", "Docker", "Tailwind CSS"],
    image: "/projects/project-software.svg",
    statusLabel: "NEXORA Solution Blueprint",
  },
  {
    id: "nexora-genai-studio",
    title: "Generative AI Workflow Orchestrator",
    category: "AI Projects",
    description:
      "Intelligent automation and AI integration interface designed to connect Generative AI APIs with structured business triggers and reviewable outputs.",
    architectureSummary:
      "Python and TypeScript orchestration layer enabling prompt workflows, structured data extraction, and automated operational actions.",
    techStack: ["Python", "Next.js", "Generative AI", "AI APIs", "Automation"],
    image: "/projects/project-ai.svg",
    statusLabel: "NEXORA AI Capability Demo",
  },
];
