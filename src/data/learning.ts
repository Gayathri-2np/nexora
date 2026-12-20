export type LearningCategory =
  | "All"
  | "AI Learning"
  | "Technical Courses"
  | "Practical Projects"
  | "Workshops";

export interface LearningProgram {
  slug: string;
  title: string;
  category: Exclude<LearningCategory, "All">;
  summary: string;
  description: string;
  focusAreas: string[];
  relatedTechnologies: string[];
  relatedProjectIds: string[];
  externalUrl: string;
  accent: "cyan" | "blue" | "purple";
  platformLabel: string;
}

export const LEARNING_CATEGORIES: LearningCategory[] = [
  "All",
  "AI Learning",
  "Technical Courses",
  "Practical Projects",
  "Workshops",
];

// Grounded strictly in the verified associated learning platform metadata
// (NextGen Learners — next-genlearners.com) without inventing pricing,
// cohorts, schedules, enrollment counts, certificates, or testimonials.
export const LEARNING_PROGRAMS: LearningProgram[] = [
  {
    slug: "generative-ai-learning",
    title: "Generative AI Learning",
    category: "AI Learning",
    summary:
      "Explore practical Generative AI fundamentals, prompt workflows, and applied model integrations.",
    description:
      "Part of the associated NextGen Learners educational ecosystem, this focus area helps learners understand how Generative AI, AI APIs, and intelligent automation fit into modern software products.",
    focusAreas: [
      "Generative AI fundamentals & reasoning patterns",
      "Structured integration with modern AI APIs",
      "Automated workflow orchestration concepts",
      "Practical review and safe evaluation of AI outputs",
    ],
    relatedTechnologies: ["Python", "Generative AI", "AI APIs", "Automation"],
    relatedProjectIds: ["nexora-genai-studio", "nextgen-learners-platform"],
    externalUrl: "https://www.next-genlearners.com/",
    accent: "purple",
    platformLabel: "NextGen Learners Focus Area",
  },
  {
    slug: "technical-courses",
    title: "Technical Courses",
    category: "Technical Courses",
    summary:
      "Structured technical pathways covering modern web development, backend engineering, and databases.",
    description:
      "Designed to build strong engineering foundations aligned with the frameworks and tools used in modern full-stack software development, delivered through the associated NextGen Learners platform.",
    focusAreas: [
      "Semantic HTML, CSS, JavaScript & TypeScript foundations",
      "Component-driven UI engineering with React & Next.js",
      "Server-side APIs using Node.js, Express.js & Python",
      "Data modeling with PostgreSQL, MongoDB & Supabase",
    ],
    relatedTechnologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "MongoDB",
    ],
    relatedProjectIds: ["nextgen-learners-platform", "nexora-lms-enterprise"],
    externalUrl: "https://www.next-genlearners.com/",
    accent: "cyan",
    platformLabel: "NextGen Learners Focus Area",
  },
  {
    slug: "practical-projects",
    title: "Practical Projects",
    category: "Practical Projects",
    summary:
      "Hands-on application building connecting frontend interfaces, APIs, databases, and deployment tooling.",
    description:
      "Translating engineering concepts into working web interfaces, modular applications, and reviewable software blueprints using modern source control and container tooling.",
    focusAreas: [
      "End-to-end architecture planning from UI to data layer",
      "Version control and collaborative workflows with Git & GitHub",
      "Design-to-code handoff using Figma and Tailwind CSS",
      "Consistent local and containerized setup with Docker",
    ],
    relatedTechnologies: ["Next.js", "Tailwind CSS", "Supabase", "Git", "GitHub", "Docker", "Figma"],
    relatedProjectIds: ["nexora-cloud-workspace", "nexora-lms-enterprise"],
    externalUrl: "https://www.next-genlearners.com/",
    accent: "blue",
    platformLabel: "NextGen Learners Focus Area",
  },
  {
    slug: "technology-workshops",
    title: "Technology Workshops",
    category: "Workshops",
    summary:
      "Interactive technical sessions exploring emerging technologies, collaborative coding, and innovation.",
    description:
      "Focused workshop themes bridging academic learning and real-world software engineering practices through the associated NextGen Learners ecosystem.",
    focusAreas: [
      "Applied engineering walkthroughs & architecture sessions",
      "Modern full-stack tooling and collaborative Git practices",
      "Emerging AI tooling and practical automation demonstrations",
      "Interactive Q&A and guided technical exploration",
    ],
    relatedTechnologies: ["React", "Next.js", "Python", "Git", "GitHub", "Generative AI"],
    relatedProjectIds: ["nextgen-learners-platform", "nexora-genai-studio"],
    externalUrl: "https://www.next-genlearners.com/",
    accent: "purple",
    platformLabel: "NextGen Learners Focus Area",
  },
];
