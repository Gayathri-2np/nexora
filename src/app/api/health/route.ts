import { apiOk } from "@/lib/backend/http";

export async function GET() {
  return apiOk({
    status: "healthy",
    service: "nexora-backend",
    timestamp: new Date().toISOString(),
  });
}
