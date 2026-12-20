import { ABOUT_CONTENT, SITE_CONFIG, WHY_CHOOSE_ITEMS } from "@/data/site";
import { SERVICES_DATA, type ServiceItem } from "@/data/services";
import { SOLUTIONS_DATA, type SolutionItem } from "@/data/solutions";
import { TECHNOLOGIES_DATA } from "@/data/technologies";
import { PROJECTS_DATA } from "@/data/projects";
import { TEAM_DATA } from "@/data/team";
import type {
  AboutPayload,
  AboutPillar,
  ContentFilterOptions,
  HeroContent,
  HomePayload,
  ServiceDetailPayload,
  ServicesPayload,
  SolutionDetailPayload,
  SolutionsPayload,
  WorkflowStep,
} from "./types";

const HOME_HERO_CONTENT: HeroContent = {
  badge: "NEXORA — Software & AI Engineering",
  titlePrefix: "Engineering Tomorrow's",
  titleHighlight: "Digital World.",
  description:
    "We transform ideas into powerful digital experiences through innovative software development, intelligent technology solutions and future-ready engineering.",
  primaryCta: {
    label: "Explore Our Services",
    href: "/services",
  },
  secondaryCta: {
    label: "Start a Project",
    href: "/contact",
  },
  image: "/images/hero-engineering.jpg",
  imageAlt: "NEXORA software engineering workstation with modern code editor",
};

const ABOUT_PILLARS: AboutPillar[] = [
  {
    id: "product-grade-architecture",
    icon: "Layers",
    title: "Product-Grade Architecture",
    description:
      "We structure every web platform, custom software system, and LMS around modular boundaries so teams can iterate confidently.",
  },
  {
    id: "applied-ai-automation",
    icon: "Cpu",
    title: "Applied AI & Automation",
    description:
      "From generative AI assistants to automated operational workflows, we focus on practical AI integrations that improve real productivity.",
  },
  {
    id: "long-term-partnership",
    icon: "ShieldCheck",
    title: "Long-Term Partnership",
    description:
      "Beyond initial delivery, NEXORA supports organizations through IT consulting, system integration, and technical stewardship.",
  },
];

const SERVICE_WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: "01",
    title: "Discovery & Architecture",
    description:
      "Aligning business objectives, user workflows, and technical scope into a structured engineering blueprint.",
    icon: "Compass",
  },
  {
    step: "02",
    title: "Iterative Engineering",
    description:
      "Building responsive interfaces, clean APIs, and modular software systems with transparent milestone reviews.",
    icon: "Code2",
  },
  {
    step: "03",
    title: "Verification & Quality",
    description:
      "Testing cross-device responsiveness, accessibility, type safety, and performance prior to release.",
    icon: "ShieldCheck",
  },
  {
    step: "04",
    title: "Deployment & Evolution",
    description:
      "Smooth rollout, system integration guidance, and ongoing technical support as requirements scale.",
    icon: "Rocket",
  },
];

// Explicit service <-> solution mapping for cross-linked detail routes.
const SERVICE_TO_SOLUTIONS: Record<string, string[]> = {
  "software-development": [
    "business-websites",
    "web-applications",
    "learning-management-systems",
    "custom-enterprise-software",
  ],
  "it-services": [
    "custom-enterprise-software",
    "business-automation-systems",
    "web-applications",
  ],
  "events-innovation": [
    "learning-management-systems",
    "ai-powered-applications",
  ],
  "ai-emerging-tech": [
    "ai-powered-applications",
    "business-automation-systems",
  ],
};

function matchesQuery(fields: string[], query: string): boolean {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  return fields.some((field) => field.toLowerCase().includes(needle));
}

function filterServices(options?: ContentFilterOptions): ServiceItem[] {
  return SERVICES_DATA.filter((service) => {
    if (options?.accent && service.accent !== options.accent) return false;
    if (options?.q) {
      return matchesQuery(
        [
          service.id,
          service.code,
          service.title,
          service.description,
          ...service.activities,
          ...service.deliverables,
        ],
        options.q
      );
    }
    return true;
  });
}

function filterSolutions(options?: ContentFilterOptions): SolutionItem[] {
  return SOLUTIONS_DATA.filter((solution) => {
    if (options?.accent && solution.accent !== options.accent) return false;
    if (options?.q) {
      return matchesQuery(
        [
          solution.id,
          solution.title,
          solution.shortDescription,
          solution.fullDescription,
          ...solution.capabilities,
        ],
        options.q
      );
    }
    return true;
  });
}

export async function getHomeData(): Promise<HomePayload> {
  return {
    site: {
      name: SITE_CONFIG.name,
      tagline: SITE_CONFIG.tagline,
      description: SITE_CONFIG.description,
      url: SITE_CONFIG.url,
      learningPlatform: SITE_CONFIG.learningPlatform,
      referenceContact: SITE_CONFIG.referenceContact,
      verifiedSocialLinks: SITE_CONFIG.verifiedSocialLinks,
    },
    hero: HOME_HERO_CONTENT,
    aboutIntro: {
      heading: ABOUT_CONTENT.introHeading,
      description: ABOUT_CONTENT.introDescription,
      highlights: ABOUT_CONTENT.introHighlights,
    },
    services: SERVICES_DATA,
    solutions: SOLUTIONS_DATA,
    technologies: TECHNOLOGIES_DATA,
    projects: PROJECTS_DATA,
    team: TEAM_DATA,
    whyChoose: WHY_CHOOSE_ITEMS,
  };
}

export async function getAboutData(): Promise<AboutPayload> {
  return {
    hero: {
      eyebrow: "About NEXORA",
      title: "Engineering Digital Systems",
      highlight: "Built to Endure.",
      description:
        "NEXORA is a software development and IT solutions company transforming ideas into practical, scalable, and intelligent digital products.",
    },
    pillars: ABOUT_PILLARS,
    about: ABOUT_CONTENT,
    whyChoose: WHY_CHOOSE_ITEMS,
    learningPlatform: SITE_CONFIG.learningPlatform,
    cta: {
      eyebrow: "Collaborate With Us",
      title: "Ready to collaborate with",
      highlight: "NEXORA?",
      description:
        "Explore our engineering services or start a conversation about your upcoming software initiative.",
      primaryLabel: "Start a Project",
      primaryHref: "/contact",
      secondaryLabel: "Explore Services",
      secondaryHref: "/services",
    },
  };
}

export async function getServicesData(
  options?: ContentFilterOptions
): Promise<ServicesPayload> {
  return {
    hero: {
      eyebrow: "Our Services",
      title: "Software, IT & AI Services",
      highlight: "Engineered for Growth.",
      description:
        "From custom software products and dependable IT consulting to technical innovation events and Generative AI solutions.",
    },
    services: filterServices(options),
    workflowSteps: SERVICE_WORKFLOW_STEPS,
    cta: {
      eyebrow: "Service Consultation",
      title: "Let's build something",
      highlight: "meaningful.",
      description:
        "Discuss your project scope, system integration goals, or AI roadmap with NEXORA.",
      primaryLabel: "Request a Service Consultation",
      primaryHref: "/contact",
      secondaryLabel: "View Solutions",
      secondaryHref: "/solutions",
    },
  };
}

export async function getServiceSlugs(): Promise<string[]> {
  return SERVICES_DATA.map((service) => service.id);
}

export async function getServiceBySlug(
  slug: string
): Promise<ServiceDetailPayload | null> {
  const service = SERVICES_DATA.find((item) => item.id === slug);
  if (!service) return null;

  const relatedSolutionIds = SERVICE_TO_SOLUTIONS[service.id] ?? [];
  const relatedSolutions = SOLUTIONS_DATA.filter((solution) =>
    relatedSolutionIds.includes(solution.id)
  );
  const relatedServices = SERVICES_DATA.filter((item) => item.id !== service.id);

  return {
    service,
    relatedServices,
    relatedSolutions,
    workflowSteps: SERVICE_WORKFLOW_STEPS,
  };
}

export async function getSolutionsData(
  options?: ContentFilterOptions
): Promise<SolutionsPayload> {
  return {
    hero: {
      eyebrow: "Digital Solutions",
      title: "Software Solutions Built for",
      highlight: "Modern Operations.",
      description:
        "Explore modular platforms and tailored digital products built to streamline workflows, elevate brand presence, and integrate practical AI.",
    },
    solutions: filterSolutions(options),
    whyChoose: WHY_CHOOSE_ITEMS,
    cta: {
      eyebrow: "Tailored Architecture",
      title: "Need a tailored",
      highlight: "software solution?",
      description:
        "Share your operational goals and our engineering team will help map out the right architecture.",
      primaryLabel: "Start a Project",
      primaryHref: "/contact",
      secondaryLabel: "Explore Technologies",
      secondaryHref: "/technologies",
    },
  };
}

export async function getSolutionSlugs(): Promise<string[]> {
  return SOLUTIONS_DATA.map((solution) => solution.id);
}

export async function getSolutionBySlug(
  slug: string
): Promise<SolutionDetailPayload | null> {
  const solution = SOLUTIONS_DATA.find((item) => item.id === slug);
  if (!solution) return null;

  const relatedServiceId = Object.entries(SERVICE_TO_SOLUTIONS).find(
    ([, solutionIds]) => solutionIds.includes(solution.id)
  )?.[0];

  const relatedService = relatedServiceId
    ? (SERVICES_DATA.find((item) => item.id === relatedServiceId) ?? null)
    : null;

  const relatedSolutions = SOLUTIONS_DATA.filter(
    (item) => item.id !== solution.id
  ).slice(0, 3);

  return {
    solution,
    relatedSolutions,
    relatedService,
  };
}
