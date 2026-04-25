import { NextRequest, NextResponse } from "next/server";

import { getSessionUserFromRequest } from "@/lib/auth/server";
import { createPresignedUpload } from "@/lib/services/storage-service";
import type { StorageUploadPayload } from "@/lib/types";

export async function POST(request: NextRequest) {
  const sessionUser = await getSessionUserFromRequest(request);

  if (!sessionUser || sessionUser.role !== "admin") {
    return NextResponse.json({ message: "Acces admin requis." }, { status: 403 });
  }

  const payload = (await request.json()) as StorageUploadPayload;

  if (!payload.fileName || !payload.contentType || !payload.kind) {
    return NextResponse.json({ message: "Informations d'upload incompletes." }, { status: 400 });
  }

  try {
    const upload = await createPresignedUpload(payload);
    return NextResponse.json({ upload });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Impossible de generer l'URL d'upload.";
    const normalizedMessage =
      message === "STORAGE_NOT_CONFIGURED"
        ? "Configurez AWS S3 avant d'activer les uploads admin."
        : message;

    return NextResponse.json({ message: normalizedMessage }, { status: 400 });
  }
}
