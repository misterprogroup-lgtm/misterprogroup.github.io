import { NextResponse } from "next/server";

import { getTrackBySlug } from "@/lib/services/catalog-service";

export async function GET(_: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  const track = await getTrackBySlug(slug);

  if (!track) {
    return NextResponse.json({ message: "Morceau introuvable." }, { status: 404 });
  }

  return NextResponse.json({ track });
}
