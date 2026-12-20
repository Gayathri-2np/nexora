import type { NextRequest } from "next/server";
import { apiOk } from "@/lib/backend/http";
import {
  getAllTechnologies,
  getTechnologyCategories,
} from "@/lib/backend/store";

export async function GET(request: NextRequest) {
  const category = request.nextUrl.searchParams.get("category");
  const q = request.nextUrl.searchParams.get("q");

  const categories = getTechnologyCategories({ category, q });
  const totalItems = categories.reduce((sum, cat) => sum + cat.items.length, 0);

  return apiOk(
    {
      categories,
      items: categories.flatMap((cat) =>
        cat.items.map((item) => ({
          ...item,
          categoryId: cat.id,
          categoryName: cat.category,
          accent: cat.accent,
        }))
      ),
    },
    {
      category: category ?? "all",
      query: q ?? "",
      categoryCount: categories.length,
      itemCount: totalItems,
      totalAvailableItems: getAllTechnologies().length,
    }
  );
}
