export interface NavItem {
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  name: "NEXORA",
  tagline: "Engineering Tomorrow's Digital World.",
  description:
    "NEXORA is a technology-driven software development company focused on building innovative digital experiences, scalable software solutions and intelligent technology products. We transform ideas into practical digital solutions through modern engineering and emerging technologies.",
  url: "https://nexora.tech",
  learningPlatform: {
    name: "NextGen Learners",
    url: "https://www.next-genlearners.com/",
    heading: "Learn. Build. Innovate.",
    description:
      "Explore practical technology learning experiences and develop the skills needed for tomorrow's digital world.",
    highlights: [
      "Generative AI Learning",
      "Technical Courses",
      "Practical Projects",
      "Technology Workshops",
    ],
    cta: "Explore Learning Platform",
  },
  // Reference contact details sourced from the associated NextGen Learners platform.
  // Marked as configurable and pending official NEXORA corporate verification prior to publication.
  referenceContact: {
    isVerifiedForNexora: false,
    sourceLabel: "Reference Contact (Associated Platform — Verify Before Publication)",
    phone: "+91 93604 56546",
    email: "info@nextgenlearners.in",
    location: "Pallavaram, Chennai, Tamil Nadu",
  },
  verifiedSocialLinks: [
    {
      label: "LinkedIn (Associated Ecosystem)",
      href: "https://www.linkedin.com/company/nextgenlearnerseducation/",
      platform: "linkedin",
    },
    {
      label: "Instagram (Associated Ecosystem)",
      href: "https://www.instagram.com/_nextgen.learners._/",
      platform: "instagram",
    },
    {
      label: "YouTube (Associated Ecosystem)",
      href: "https://m.youtube.com/@nextgenlearners_edu",
      platform: "youtube",
    },
  ],
  copyright: "© 2026 NEXORA. All Rights Reserved.",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Technologies", href: "/technologies" },
  { label: "Projects", href: "/projects" },
  { label: "Team", href: "/team" },
  { label: "Learning", href: "/#learning" },
  { label: "Contact", href: "/contact" },
];

export const ABOUT_CONTENT = {
  heading: "Building the Future Through Technology.",
  description:
    "NEXORA is driven by innovation, engineering and a passion for creating meaningful digital experiences. We focus on delivering practical software solutions that help businesses grow and adapt to an evolving digital world.",
  introHeading: "Technology That Moves Businesses Forward.",
  introDescription:
    "NEXORA is a software development and IT solutions company focused on building reliable, scalable and innovative digital products. From modern websites and web applications to custom software and AI-powered solutions, we help businesses turn ideas into technology.",
  introHighlights: [
    "Innovation",
    "Engineering Excellence",
    "Scalable Solutions",
    "Client-Focused Development",
  ],
  mission:
    "To empower businesses through innovative, reliable and scalable technology solutions.",
  vision:
    "To become a trusted technology partner for businesses by engineering meaningful digital experiences.",
  values: [
    {
      title: "Innovation",
      description:
        "Exploring modern engineering patterns and emerging technologies to craft forward-looking digital products.",
    },
    {
      title: "Integrity",
      description:
        "Transparent collaboration, realistic timelines, and honest architectural recommendations at every stage.",
    },
    {
      title: "Quality",
      description:
        "Maintainable codebases, clean interfaces, and rigorous verification across devices and user flows.",
    },
    {
      title: "Collaboration",
      description:
        "Working closely with stakeholders to translate domain goals into dependable software systems.",
    },
    {
      title: "Continuous Improvement",
      description:
        "Refining performance, accessibility, and engineering standards as technology evolves.",
    },
  ],
};

export const WHY_CHOOSE_ITEMS = [
  {
    title: "Client-Focused Development",
    description:
      "Every architecture and interface decision is shaped around real operational workflows and business objectives.",
    icon: "Target",
  },
  {
    title: "Innovative Engineering",
    description:
      "Modern full-stack engineering combined with AI capabilities to deliver practical competitive advantages.",
    icon: "Cpu",
  },
  {
    title: "Scalable Architecture",
    description:
      "Modular codebases and clean data boundaries engineered to grow seamlessly alongside your organization.",
    icon: "Layers",
  },
  {
    title: "Modern Technologies",
    description:
      "Built on proven frameworks including Next.js, React, TypeScript, Node.js, Python, and cloud-ready databases.",
    icon: "Sparkles",
  },
  {
    title: "Quality-Driven Development",
    description:
      "Strong typing, accessible UI components, and responsive verification across desktop, tablet, and mobile.",
    icon: "ShieldCheck",
  },
  {
    title: "Reliable Technical Support",
    description:
      "Ongoing IT consulting, integration guidance, and dependable post-launch technical assistance.",
    icon: "Headset",
  },
] as const;
