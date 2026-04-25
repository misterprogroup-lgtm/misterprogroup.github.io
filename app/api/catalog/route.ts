import { NextRequest, NextResponse } from "next/server";

import { getCatalog } from "@/lib/services/catalog-service";
import type { CatalogFilter } from "@/lib/types";

export async function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams.get("search") || "";
  const filter = (request.nextUrl.searchParams.get("filter") as CatalogFilter | null) || "all";

  return NextResponse.json(await getCatalog({ search, filter }));
}
