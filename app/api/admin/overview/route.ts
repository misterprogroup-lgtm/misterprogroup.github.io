import { NextRequest, NextResponse } from "next/server";

import { getSessionUserFromRequest } from "@/lib/auth/server";
import { getAdminOverview } from "@/lib/services/admin-service";

export async function GET(request: NextRequest) {
  const sessionUser = await getSessionUserFromRequest(request);

  if (!sessionUser || sessionUser.role !== "admin") {
    return NextResponse.json({ message: "Acces admin requis." }, { status: 403 });
  }

  return NextResponse.json({
    overview: await getAdminOverview()
  });
}
