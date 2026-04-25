import { NextResponse } from "next/server";

import { getPrismaClient } from "@/lib/db";
import { getTrackBySlug } from "@/lib/services/catalog-service";
import { createPreviewWaveBuffer } from "@/lib/services/audio-preview-service";
import { createPresignedDownload } from "@/lib/services/storage-service";

export async function GET(_: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  const prisma = getPrismaClient();

  if (prisma) {
    const track = await prisma.track.findUnique({
      where: { slug },
      include: {
        assets: {
          where: {
            kind: "AUDIO"
          },
          orderBy: {
            isPrimary: "desc"
          }
        }
      }
    });

    if (!track) {
      return NextResponse.json({ message: "Morceau introuvable." }, { status: 404 });
    }

    if (track.assets[0]) {
      const signedUrl = await createPresignedDownload(track.assets[0].storageKey);

      if (signedUrl) {
        return NextResponse.redirect(signedUrl);
      }
    }

    return new NextResponse(createPreviewWaveBuffer(track.previewFrequency), {
      headers: {
        "Content-Type": "audio/wav",
        "Cache-Control": "no-store"
      }
    });
  }

  const fallbackTrack = await getTrackBySlug(slug);

  if (!fallbackTrack) {
    return NextResponse.json({ message: "Morceau introuvable." }, { status: 404 });
  }

  const frequency = Number(new URL(fallbackTrack.streamUrl, "https://ngowamix.local").searchParams.get("freq") || "392");

  return new NextResponse(createPreviewWaveBuffer(frequency), {
    headers: {
      "Content-Type": "audio/wav",
      "Cache-Control": "no-store"
    }
  });
}
