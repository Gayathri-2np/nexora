export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  initials: string;
  accent: "cyan" | "blue" | "purple";
  photo?: string;
}

// STRICT REQUIREMENT: ONLY THREE TEAM MEMBERS ALLOWED.
// Exact spelling preserved; no invented biographies, qualifications, or social links.
export const TEAM_DATA: TeamMember[] = [
  {
    id: "anesh-kumar",
    name: "ANESH KUMAR",
    designation: "Founder & CEO",
    initials: "AK",
    accent: "cyan",
    photo: "/images/team/anesh-kumar.jpg",
  },
  {
    id: "tharun-e",
    name: "THARUN E",
    designation: "Co-Founder & CTO",
    initials: "TE",
    accent: "blue",
    photo: "/images/team/tharun-e.jpg",
  },
  {
    id: "shrujana-g",
    name: "SHRUJANA G",
    designation: "Chief Academic Officer",
    initials: "SG",
    accent: "purple",
    photo: "/images/team/shrujana-g.jpg",
  },
];
