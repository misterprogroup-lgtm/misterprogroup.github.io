import { NextRequest, NextResponse } from "next/server";

import { getSessionUserFromRequest } from "@/lib/auth/server";

export async function GET(request: NextRequest) {
  const sessionUser = await getSessionUserFromRequest(request);

  if (!sessionUser) {
    return NextResponse.json({ message: "Aucune session active." }, { status: 401 });
  }

  return NextResponse.json({ user: sessionUser });
}
