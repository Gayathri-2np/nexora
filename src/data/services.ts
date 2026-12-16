export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  description: string;
  activities: string[];
  icon: "Code2" | "ServerCog" | "Sparkles" | "BrainCircuit";
  accent: "cyan" | "blue" | "purple";
  deliverables: string[];
  image: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "software-development",
    code: "SERVICE 01",
    title: "Software Development",
    description:
      "Building modern digital products that solve real business problems.",
    activities: [
      "Website Development",
      "Web Application Development",
      "Custom Software Development",
      "Learning Management Systems",
      "Business Automation",
    ],
    icon: "Code2",
    accent: "cyan",
    image: "/images/services/software-development.jpg",
    deliverables: [
      "Responsive web platforms with modern UI/UX",
      "Full-stack web applications and admin portals",
      "Custom enterprise software & workflow modules",
      "Scalable LMS architectures for organizations",
    ],
  },
  {
    id: "it-services",
    code: "SERVICE 02",
    title: "IT Services",
    description:
      "Delivering dependable technology services and software solutions for businesses.",
    activities: [
      "IT Consulting",
      "Technical Support",
      "Software Solutions",
      "System Integration",
      "Digital Transformation",
    ],
    icon: "ServerCog",
    accent: "blue",
    image: "/images/services/it-services.jpg",
    deliverables: [
      "Technology roadmaps and architecture advisory",
      "Cross-system API and platform integration",
      "Legacy workflow modernization & migration",
      "Structured technical maintenance & support",
    ],
  },
  {
    id: "events-innovation",
    code: "SERVICE 03",
    title: "Events & Innovation",
    description:
      "Encouraging technology innovation through collaborative technical experiences.",
    activities: [
      "Hackathons",
      "Coding Events",
      "Technical Workshops",
      "Innovation Programs",
    ],
    icon: "Sparkles",
    accent: "purple",
    image: "/images/services/events-innovation.jpg",
    deliverables: [
      "End-to-end hackathon & coding event formats",
      "Hands-on technical workshop tracks",
      "Rapid prototyping & product ideation sprints",
      "Collaborative developer innovation programs",
    ],
  },
  {
    id: "ai-emerging-tech",
    code: "SERVICE 04",
    title: "AI & Emerging Technologies",
    description:
      "Exploring intelligent technologies to create next-generation digital solutions.",
    activities: [
      "Generative AI Solutions",
      "AI Integration",
      "AI-Powered Applications",
      "Automation Solutions",
      "Emerging Technology Research",
    ],
    icon: "BrainCircuit",
    accent: "cyan",
    image: "/images/services/ai-emerging-tech.jpg",
    deliverables: [
      "Generative AI copilots and knowledge assistants",
      "LLM API orchestration inside existing products",
      "Intelligent process and workflow automation",
      "Applied emerging technology prototypes",
    ],
  },
];
