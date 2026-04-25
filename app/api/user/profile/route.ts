import { NextRequest, NextResponse } from "next/server";

import { getSessionUserFromRequest } from "@/lib/auth/server";
import { getUserProfile } from "@/lib/services/user-service";

export async function GET(request: NextRequest) {
  const sessionUser = await getSessionUserFromRequest(request);

  if (!sessionUser) {
    return NextResponse.json({ message: "Connexion requise." }, { status: 401 });
  }

  return NextResponse.json({
    profile: await getUserProfile(sessionUser.id)
  });
}
