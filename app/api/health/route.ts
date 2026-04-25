import { NextResponse } from "next/server";

import { isCinetPayConfigured, isDatabaseConfigured, isS3Configured } from "@/lib/env";

export function GET() {
  return NextResponse.json({
    service: "NgowaMix API",
    status: "ok",
    timestamp: new Date().toISOString(),
    integrations: {
      database: isDatabaseConfigured(),
      payments: isCinetPayConfigured(),
      storage: isS3Configured()
    }
  });
}
