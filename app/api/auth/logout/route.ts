import { NextResponse } from "next/server";

import { clearSessionCookie } from "@/lib/auth/server";

export async function GET(request: Request) {
  await clearSessionCookie();
  return NextResponse.redirect(new URL("/", request.url));
}

export async function POST() {
  await clearSessionCookie();
  return NextResponse.json({ message: "Deconnexion effectuee." });
}
