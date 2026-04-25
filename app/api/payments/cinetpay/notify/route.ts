import { NextRequest, NextResponse } from "next/server";

import { verifyCinetPayNotificationHmac } from "@/lib/services/payment-service";
import { syncPaymentStatusFromProvider } from "@/lib/services/premium-service";

async function readNotificationPayload(request: NextRequest) {
  const formData = await request.formData();
  const payload: Record<string, string> = {};

  for (const [key, value] of formData.entries()) {
    payload[key] = String(value);
  }

  return payload;
}

export async function GET() {
  return NextResponse.json({ ok: true });
}

export async function POST(request: NextRequest) {
  const payload = await readNotificationPayload(request);
  const reference = payload.cpm_trans_id;

  if (!reference) {
    return NextResponse.json({ message: "Reference de transaction manquante." }, { status: 400 });
  }

  const isValidHmac = verifyCinetPayNotificationHmac(payload, request.headers.get("x-token"));

  if (!isValidHmac) {
    return NextResponse.json({ message: "HMAC CinetPay invalide." }, { status: 401 });
  }

  try {
    const transaction = await syncPaymentStatusFromProvider(reference, payload, true);

    return NextResponse.json({
      ok: true,
      reference,
      status: transaction?.status || null
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Impossible de synchroniser la transaction.";
    return NextResponse.json({ message }, { status: 400 });
  }
}
