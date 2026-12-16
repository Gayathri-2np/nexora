export interface TechCategory {
  id: string;
  category: string;
  subtitle: string;
  accent: "cyan" | "blue" | "purple";
  items: {
    name: string;
    role: string;
    shortCode: string;
  }[];
}

export const TECHNOLOGIES_DATA: TechCategory[] = [
  {
    id: "frontend",
    category: "Frontend",
    subtitle: "Modern, accessible, and high-performance user interfaces",
    accent: "cyan",
    items: [
      { name: "HTML", role: "Semantic web structure & accessibility", shortCode: "HTML5" },
      { name: "CSS", role: "Modern layout systems & visual polish", shortCode: "CSS3" },
      { name: "JavaScript", role: "Interactive client-side engineering", shortCode: "JS" },
      { name: "React", role: "Component-driven UI architecture", shortCode: "React" },
      { name: "Next.js", role: "App Router, SSR & optimized web delivery", shortCode: "Next" },
      { name: "Tailwind CSS", role: "Utility-first design system styling", shortCode: "TW" },
    ],
  },
  {
    id: "backend",
    category: "Backend",
    subtitle: "Reliable server runtimes, APIs, and service orchestration",
    accent: "blue",
    items: [
      { name: "Node.js", role: "Event-driven JavaScript server runtime", shortCode: "Node" },
      { name: "Express.js", role: "Lightweight REST APIs & middleware", shortCode: "Express" },
      { name: "Python", role: "Backend services, automation & AI workflows", shortCode: "Py" },
    ],
  },
  {
    id: "database",
    category: "Database",
    subtitle: "Structured relational and flexible document data layers",
    accent: "purple",
    items: [
      { name: "MongoDB", role: "Flexible document-oriented storage", shortCode: "Mongo" },
      { name: "PostgreSQL", role: "ACID-compliant relational data systems", shortCode: "PG" },
      { name: "Supabase", role: "Managed Postgres & modern backend tooling", shortCode: "Supa" },
    ],
  },
  {
    id: "tools",
    category: "Tools",
    subtitle: "Version control, UI design collaboration, and containerization",
    accent: "cyan",
    items: [
      { name: "Git", role: "Distributed source control & branching", shortCode: "Git" },
      { name: "GitHub", role: "Code collaboration & CI/CD workflows", shortCode: "GH" },
      { name: "Figma", role: "UI/UX prototyping & design handoff", shortCode: "Figma" },
      { name: "Docker", role: "Consistent containerized environments", shortCode: "Docker" },
    ],
  },
  {
    id: "ai",
    category: "AI",
    subtitle: "Applied intelligence, generative models, and automation",
    accent: "purple",
    items: [
      { name: "Generative AI", role: "LLM-powered synthesis, chat & reasoning", shortCode: "GenAI" },
      { name: "AI APIs", role: "Model orchestration & structured integrations", shortCode: "API" },
      { name: "Automation", role: "Intelligent process & workflow pipelines", shortCode: "Auto" },
    ],
  },
];
