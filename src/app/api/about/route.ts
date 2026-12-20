import { getAboutData } from "@/lib/backend/content-store";
import { jsonOk } from "@/lib/backend/http";

export async function GET() {
  const data = await getAboutData();
  return jsonOk(data);
}
