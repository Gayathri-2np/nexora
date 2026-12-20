import type { SITE_CONFIG } from "@/data/site";
import type { ServiceItem } from "@/data/services";
import type { SolutionItem } from "@/data/solutions";
import type { TechCategory } from "@/data/technologies";
import type { ProjectItem } from "@/data/projects";
import type { TeamMember } from "@/data/team";

export type AccentColor = "cyan" | "blue" | "purple";

export interface ApiMeta {
  timestamp: string;
  count?: number;
  filters?: Record<string, string | undefined>;
}

export interface ApiSuccess<T> {
  ok: true;
  data: T;
  meta: ApiMeta;
}

export interface ApiError {
  ok: false;
  error: {
    code: string;
    message: string;
  };
  meta: ApiMeta;
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

export interface HeroContent {
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  image: string;
  imageAlt: string;
}

export interface PageHeroContent {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
}

export interface CtaBannerContent {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export interface AboutPillar {
  id: string;
  icon: "Layers" | "Cpu" | "ShieldCheck";
  title: string;
  description: string;
}

export interface AboutValueItem {
  title: string;
  description: string;
}

export interface AboutDetails {
  heading: string;
  description: string;
  introHeading: string;
  introDescription: string;
  introHighlights: string[];
  mission: string;
  vision: string;
  values: AboutValueItem[];
}

export interface WhyChooseItem {
  title: string;
  description: string;
  icon: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
  icon: "Compass" | "Code2" | "ShieldCheck" | "Rocket";
}

export interface HomePayload {
  site: {
    name: string;
    tagline: string;
    description: string;
    url: string;
    learningPlatform: typeof SITE_CONFIG.learningPlatform;
    referenceContact: typeof SITE_CONFIG.referenceContact;
    verifiedSocialLinks: typeof SITE_CONFIG.verifiedSocialLinks;
  };
  hero: HeroContent;
  aboutIntro: {
    heading: string;
    description: string;
    highlights: string[];
  };
  services: ServiceItem[];
  solutions: SolutionItem[];
  technologies: TechCategory[];
  projects: ProjectItem[];
  team: TeamMember[];
  whyChoose: readonly WhyChooseItem[];
}

export interface AboutPayload {
  hero: PageHeroContent;
  pillars: AboutPillar[];
  about: AboutDetails;
  whyChoose: readonly WhyChooseItem[];
  learningPlatform: typeof SITE_CONFIG.learningPlatform;
  cta: CtaBannerContent;
}

export interface ServicesPayload {
  hero: PageHeroContent;
  services: ServiceItem[];
  workflowSteps: WorkflowStep[];
  cta: CtaBannerContent;
}

export interface ServiceDetailPayload {
  service: ServiceItem;
  relatedServices: ServiceItem[];
  relatedSolutions: SolutionItem[];
  workflowSteps: WorkflowStep[];
}

export interface SolutionsPayload {
  hero: PageHeroContent;
  solutions: SolutionItem[];
  whyChoose: readonly WhyChooseItem[];
  cta: CtaBannerContent;
}

export interface SolutionDetailPayload {
  solution: SolutionItem;
  relatedSolutions: SolutionItem[];
  relatedService: ServiceItem | null;
}

export interface ContentFilterOptions {
  accent?: AccentColor;
  q?: string;
}
