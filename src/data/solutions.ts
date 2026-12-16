export interface SolutionItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  capabilities: string[];
  icon:
    | "Globe"
    | "AppWindow"
    | "GraduationCap"
    | "Building2"
    | "Bot"
    | "Workflow";
  accent: "cyan" | "blue" | "purple";
  image: string;
}

export const SOLUTIONS_DATA: SolutionItem[] = [
  {
    id: "business-websites",
    title: "Business Websites",
    shortDescription:
      "High-performance corporate websites designed for brand authority, clarity, and responsive speed.",
    fullDescription:
      "Modern, search-ready corporate websites engineered with Next.js, semantic architecture, and precision visual storytelling to represent technology-forward brands.",
    capabilities: [
      "Custom corporate design systems",
      "SEO metadata & semantic structure",
      "Responsive mobile-first layouts",
      "Optimized asset loading & Core Web Vitals",
    ],
    icon: "Globe",
    accent: "cyan",
    image: "/images/solutions/business-websites.jpg",
  },
  {
    id: "web-applications",
    title: "Web Applications",
    shortDescription:
      "Interactive, resilient browser-based software applications tailored to complex operational workflows.",
    fullDescription:
      "Component-driven web applications featuring clean state architecture, role-ready interfaces, and intuitive dashboards built for daily operational speed.",
    capabilities: [
      "Modular React & Next.js architecture",
      "Interactive data views and filters",
      "Clean API integration readiness",
      "Accessible UI component primitives",
    ],
    icon: "AppWindow",
    accent: "blue",
    image: "/images/solutions/web-applications.jpg",
  },
  {
    id: "learning-management-systems",
    title: "Learning Management Systems",
    shortDescription:
      "Structured digital learning environments supporting courses, cohorts, assessments, and progress tracking.",
    fullDescription:
      "Scalable LMS platforms designed for structured technical education, cohort management, interactive modules, and clean administrative oversight.",
    capabilities: [
      "Curriculum & module organization",
      "Progress tracking & cohort views",
      "Interactive learning interfaces",
      "Extensible platform architecture",
    ],
    icon: "GraduationCap",
    accent: "purple",
    image: "/images/solutions/learning-management.jpg",
  },
  {
    id: "custom-enterprise-software",
    title: "Custom Enterprise Software",
    shortDescription:
      "Bespoke internal tools and multi-module software platforms engineered around unique business logic.",
    fullDescription:
      "Purpose-built software systems that unify fragmented spreadsheets, manual approvals, and disconnected tools into one reliable digital core.",
    capabilities: [
      "Domain-specific workflow modeling",
      "System & third-party integration readiness",
      "Maintainable TypeScript & Python stacks",
      "Scalable relational & document schemas",
    ],
    icon: "Building2",
    accent: "cyan",
    image: "/images/solutions/enterprise-software.jpg",
  },
  {
    id: "ai-powered-applications",
    title: "AI-Powered Applications",
    shortDescription:
      "Intelligent software infused with Generative AI, structured extraction, and assistive user experiences.",
    fullDescription:
      "Practical AI-enabled software integrating modern LLM APIs, retrieval workflows, and smart assistant interfaces directly into everyday business products.",
    capabilities: [
      "Generative AI workflow integration",
      "Context-aware assistant interfaces",
      "Structured output & classification pipelines",
      "Guardrailed human-in-the-loop controls",
    ],
    icon: "Bot",
    accent: "purple",
    image: "/images/solutions/ai-applications.jpg",
  },
  {
    id: "business-automation-systems",
    title: "Business Automation Systems",
    shortDescription:
      "Streamlined operational pipelines that reduce repetitive manual work and improve execution consistency.",
    fullDescription:
      "Automated scheduling, data routing, notification pipelines, and task orchestration systems built to eliminate operational bottlenecks.",
    capabilities: [
      "Rule-based & AI-assisted task routing",
      "Automated reporting & status pipelines",
      "Cross-platform webhook & API orchestration",
      "Audit-friendly execution visibility",
    ],
    icon: "Workflow",
    accent: "blue",
    image: "/images/solutions/business-automation.jpg",
  },
];
