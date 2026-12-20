import { jsonOk } from "@/lib/backend/http";

export async function GET() {
  return jsonOk({
    name: "NEXORA Backend API",
    version: "1.0.0",
    status: "healthy",
    endpoints: [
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
    ],
  });
}
