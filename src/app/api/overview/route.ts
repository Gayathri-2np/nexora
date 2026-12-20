import { apiOk } from "@/lib/backend/http";
import { getBackendOverview } from "@/lib/backend/store";

export async function GET() {
  return apiOk(getBackendOverview());
}
