import { NextRequest, NextResponse } from "next/server";

import { env } from "@/lib/env";
import { syncPaymentStatusFromProvider } from "@/lib/services/premium-service";

export async function GET(request: NextRequest) {
  const reference = request.nextUrl.searchParams.get("transactionId");

  if (!reference) {
    return NextResponse.redirect(new URL("/premium?payment=missing", env.siteUrl));
  }

  try {
    const transaction = await syncPaymentStatusFromProvider(reference);
    const status = transaction?.status?.toLowerCase() || "pending";
    const target =
      status === "accepted"
        ? `/profil?payment=accepted&transaction=${reference}`
        : status === "waiting_customer"
          ? `/premium?payment=waiting&transaction=${reference}`
          : `/premium?payment=${status}&transaction=${reference}`;

    return NextResponse.redirect(new URL(target, env.siteUrl));
  } catch {
    return NextResponse.redirect(new URL(`/premium?payment=error&transaction=${reference}`, env.siteUrl));
  }
}
