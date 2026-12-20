import { jsonOk } from "@/lib/backend/http";

export async function GET() {
  return jsonOk({
    name: "NEXORA Backend API",
    version: "1.0.0",
    status: "healthy",
    endpoints: [
      { method: "GET", path: "/api/health", description: "Health check, storage mode, notifications & route summary" },
      { method: "GET", path: "/api/overview", description: "Aggregated counts and route map across all NEXORA domains" },
      { method: "GET", path: "/api/home", description: "Aggregated Home page content" },
      { method: "GET", path: "/api/about", description: "About page pillars, mission, vision, values & CTA" },
      {
        method: "GET",
        path: "/api/services",
        description: "Services listing & workflow steps (supports ?accent=cyan|blue|purple&q=)",
      },
      {
        method: "GET",
        path: "/api/services/[slug]",
        description: "Single service detail with related services & solutions",
      },
      {
        method: "GET",
        path: "/api/solutions",
        description: "Solutions listing (supports ?accent=cyan|blue|purple&q=)",
      },
      {
        method: "GET",
        path: "/api/solutions/[slug]",
        description: "Single solution detail with related service & solutions",
      },
      {
        method: "GET",
        path: "/api/technologies",
        description: "Technologies & categories listing (supports ?category=&q=)",
      },
      {
        method: "GET",
        path: "/api/technologies/[slug]",
        description: "Single technology or category detail with related projects & learning",
      },
      {
        method: "GET",
        path: "/api/projects",
        description: "Projects showcase listing (supports ?category=&tech=&q=)",
      },
      {
        method: "GET",
        path: "/api/projects/[id]",
        description: "Single project detail with linked technologies & learning pathways",
      },
      {
        method: "GET",
        path: "/api/team",
        description: "Verified leadership team listing (supports ?q=)",
      },
      {
        method: "GET",
        path: "/api/team/[id]",
        description: "Single verified leadership team profile",
      },
      {
        method: "GET",
        path: "/api/learning",
        description: "NextGen Learners overview & focus areas (supports ?category=&q=)",
      },
      {
        method: "GET",
        path: "/api/learning/[slug]",
        description: "Single learning pathway detail with related technologies & projects",
      },
      {
        method: "POST",
        path: "/api/contact",
        description: "Submit a contact enquiry",
      },
      {
        method: "GET",
        path: "/api/contact",
        description: "List contact enquiries (admin API key required in production)",
      },
      {
        method: "GET|PATCH|DELETE",
        path: "/api/contact/[id]",
        description: "Manage a single contact enquiry (admin API key required in production)",
      },
      {
        method: "POST",
        path: "/api/quotes",
        description: "Submit a project quote request",
      },
      {
        method: "GET",
        path: "/api/quotes",
        description: "List quote requests (admin API key required in production)",
      },
      {
        method: "GET|PATCH|DELETE",
        path: "/api/quotes/[id]",
        description: "Manage a single quote request (admin API key required in production)",
      },
      {
        method: "GET",
        path: "/api/inquiries",
        description: "List combined contact enquiries and quote requests (admin API key required in production)",
      },
      {
        method: "POST",
        path: "/api/inquiries/status",
        description: "Track enquiry or quote status by reference ID and email",
      },
    ],
  });
}
