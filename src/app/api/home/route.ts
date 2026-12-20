import { getHomeData } from "@/lib/backend/content-store";
import { jsonOk } from "@/lib/backend/http";

export async function GET() {
  const data = await getHomeData();
  return jsonOk(data);
}
