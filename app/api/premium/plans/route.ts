import { NextResponse } from "next/server";

import { getPaymentMethods, getPremiumPlans } from "@/lib/services/premium-service";

export async function GET() {
  return NextResponse.json({
    plans: await getPremiumPlans(),
    paymentMethods: await getPaymentMethods()
  });
}
