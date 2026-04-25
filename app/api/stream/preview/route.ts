import { NextRequest, NextResponse } from "next/server";

import { createPreviewWaveBuffer } from "@/lib/services/audio-preview-service";

export function GET(request: NextRequest) {
  const frequency = Number(request.nextUrl.searchParams.get("freq") || "392");
  const safeFrequency = Number.isFinite(frequency) ? Math.min(Math.max(frequency, 220), 880) : 392;
  const audio = createPreviewWaveBuffer(safeFrequency);

  return new NextResponse(audio, {
    headers: {
      "Content-Type": "audio/wav",
      "Cache-Control": "no-store"
    }
  });
}
