import { NextRequest, NextResponse } from "next/server";

import { getSessionUserFromRequest } from "@/lib/auth/server";
import { getPrismaClient } from "@/lib/db";
import { getTrackBySlug } from "@/lib/services/catalog-service";
import { createPreviewWaveBuffer } from "@/lib/services/audio-preview-service";
import { userHasPremiumAccess } from "@/lib/services/premium-service";
import { createPresignedDownload } from "@/lib/services/storage-service";

export async function GET(request: NextRequest, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  const sessionUser = await getSessionUserFromRequest(request);
  const track = await getTrackBySlug(slug);

  if (!track) {
    return NextResponse.json({ message: "Morceau introuvable." }, { status: 404 });
  }

  if (!sessionUser) {
    return NextResponse.json({ message: "Connexion requise pour le telechargement Premium." }, { status: 401 });
  }

  const hasPremiumAccess = await userHasPremiumAccess(sessionUser.id);

  if (!hasPremiumAccess) {
    return NextResponse.json(
      { message: "Passez Premium sur NgowaMix pour telecharger vos musiques preferees." },
      { status: 403 }
    );
  }

  const prisma = getPrismaClient();

  if (prisma) {
    const trackRecord = await prisma.track.findUnique({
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

    if (trackRecord) {
      await prisma.download.create({
        data: {
          userId: sessionUser.id,
          trackId: trackRecord.id
        }
      });
    }

    if (trackRecord?.assets[0]) {
      const presignedUrl = await createPresignedDownload(trackRecord.assets[0].storageKey);

      if (presignedUrl) {
        return NextResponse.redirect(presignedUrl);
      }
    }

    if (trackRecord) {
      const audio = createPreviewWaveBuffer(trackRecord.previewFrequency);

      return new NextResponse(audio, {
        headers: {
          "Content-Type": "audio/wav",
          "Content-Disposition": `attachment; filename="${slug}.wav"`
        }
      });
    }
  }

  const frequency = Number(new URL(track.streamUrl, "https://ngowamix.local").searchParams.get("freq") || "392");
  const audio = createPreviewWaveBuffer(frequency);

  return new NextResponse(audio, {
    headers: {
      "Content-Type": "audio/wav",
      "Content-Disposition": `attachment; filename="${track.slug}.wav"`
    }
  });
}
