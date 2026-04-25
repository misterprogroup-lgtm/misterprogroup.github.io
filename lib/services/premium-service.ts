import { randomUUID } from "node:crypto";

import { paymentMethods as fallbackPaymentMethods, premiumPlans as fallbackPremiumPlans } from "@/lib/data/mock-data";
import { getPrismaClient, requirePrismaClient } from "@/lib/db";
import { isCinetPayConfigured } from "@/lib/env";
import { buildCheckoutReference, initializeCinetPayCheckout, mapCinetPayStatus, verifyCinetPayTransaction } from "@/lib/services/payment-service";
import { paymentMethodWithReadiness, planRecordToDto } from "@/lib/services/serializers";
import type { CheckoutPayload, CheckoutSession, PaymentMethod, PremiumPlan, SessionUser } from "@/lib/types";

function addDays(baseDate: Date, days: number) {
  const nextDate = new Date(baseDate);
  nextDate.setDate(nextDate.getDate() + days);
  return nextDate;
}

function methodCodeFromId(methodId: string) {
  const map: Record<string, "ORANGE_MONEY" | "MTN_MONEY" | "MOOV_MONEY" | "BANK_CARD"> = {
    "orange-money": "ORANGE_MONEY",
    "mtn-money": "MTN_MONEY",
    "moov-money": "MOOV_MONEY",
    "bank-card": "BANK_CARD"
  };

  return map[methodId];
}

export async function getPremiumPlans(): Promise<PremiumPlan[]> {
  const prisma = getPrismaClient();

  if (!prisma) {
    return fallbackPremiumPlans;
  }

  const planRecords = await prisma.premiumPlan.findMany({
    orderBy: {
      priceFcfa: "asc"
    }
  });

  return planRecords.map(planRecordToDto);
}

export async function getPaymentMethods(): Promise<PaymentMethod[]> {
  return fallbackPaymentMethods.map((method) => paymentMethodWithReadiness(method, isCinetPayConfigured()));
}

export async function syncUserAccessTier(userId: string) {
  const prisma = requirePrismaClient();
  const now = new Date();

  await prisma.subscription.updateMany({
    where: {
      userId,
      status: "ACTIVE",
      endsAt: {
        lte: now
      }
    },
    data: {
      status: "EXPIRED"
    }
  });

  const activeSubscription = await prisma.subscription.findFirst({
    where: {
      userId,
      status: "ACTIVE",
      endsAt: {
        gt: now
      }
    },
    include: {
      plan: true
    },
    orderBy: {
      endsAt: "desc"
    }
  });

  await prisma.user.update({
    where: { id: userId },
    data: {
      tier: activeSubscription ? "PREMIUM" : "FREE"
    }
  });

  return activeSubscription;
}

export async function userHasPremiumAccess(userId: string) {
  try {
    const subscription = await syncUserAccessTier(userId);
    return Boolean(subscription);
  } catch {
    return false;
  }
}

async function activateSubscriptionFromPayment(paymentId: string) {
  const prisma = requirePrismaClient();
  const payment = await prisma.paymentTransaction.findUnique({
    where: { id: paymentId },
    include: {
      plan: true,
      user: true
    }
  });

  if (!payment) {
    return null;
  }

  const now = new Date();

  if (payment.status === "ACCEPTED" && payment.subscriptionId) {
    return prisma.subscription.findUnique({
      where: { id: payment.subscriptionId }
    });
  }

  const currentSubscription = await prisma.subscription.findFirst({
    where: {
      userId: payment.userId,
      status: "ACTIVE",
      endsAt: {
        gt: now
      }
    },
    orderBy: {
      endsAt: "desc"
    }
  });

  const subscriptionBase = currentSubscription?.endsAt && currentSubscription.endsAt > now ? currentSubscription.endsAt : now;
  const nextEndsAt = addDays(subscriptionBase, payment.plan.durationDays);

  const subscription = currentSubscription
    ? await prisma.subscription.update({
        where: { id: currentSubscription.id },
        data: {
          planId: payment.planId,
          endsAt: nextEndsAt,
          autoRenew: true
        }
      })
    : await prisma.subscription.create({
        data: {
          userId: payment.userId,
          planId: payment.planId,
          status: "ACTIVE",
          startedAt: now,
          endsAt: nextEndsAt,
          autoRenew: true
        }
      });

  await prisma.paymentTransaction.update({
    where: { id: payment.id },
    data: {
      status: "ACCEPTED",
      verifiedAt: new Date(),
      subscriptionId: subscription.id
    }
  });

  await prisma.user.update({
    where: { id: payment.userId },
    data: {
      tier: "PREMIUM"
    }
  });

  return subscription;
}

export async function createCheckoutSession(payload: CheckoutPayload, actor: SessionUser | null): Promise<CheckoutSession> {
  const prisma = requirePrismaClient();
  const methods = await getPaymentMethods();
  const paymentMethod = methods.find((method) => method.id === payload.paymentMethodId);

  if (!paymentMethod) {
    throw new Error("PAYMENT_METHOD_NOT_FOUND");
  }

  const user = actor
    ? await prisma.user.findUnique({ where: { id: actor.id } })
    : await prisma.user.findUnique({ where: { email: payload.email.trim().toLowerCase() } });

  if (!user) {
    throw new Error("USER_NOT_FOUND");
  }

  const plan = await prisma.premiumPlan.findUnique({
    where: { id: payload.planId }
  });

  if (!plan) {
    throw new Error("PLAN_NOT_FOUND");
  }

  const reference = buildCheckoutReference();
  const transaction = await prisma.paymentTransaction.create({
    data: {
      reference,
      provider: "CINETPAY",
      methodCode: methodCodeFromId(paymentMethod.id),
      status: isCinetPayConfigured() ? "PENDING" : "PENDING_CONFIGURATION",
      amountFcfa: plan.priceFcfa,
      currency: "XOF",
      description: `${plan.name} - NgowaMix`,
      userId: user.id,
      planId: plan.id,
      metadata: {
        payloadId: randomUUID(),
        email: user.email,
        phoneNumber: payload.phoneNumber || null
      }
    }
  });

  if (!isCinetPayConfigured()) {
    return {
      sessionId: transaction.id,
      planId: plan.id,
      paymentMethodId: paymentMethod.id,
      provider: "cinetpay",
      transactionId: transaction.reference,
      status: "pending_configuration",
      nextStep: "Ajoutez vos identifiants CinetPay pour activer Orange Money, MTN Money, Moov Money et la carte bancaire."
    };
  }

  try {
    const checkout = await initializeCinetPayCheckout({
      reference: transaction.reference,
      amountFcfa: plan.priceFcfa,
      description: transaction.description,
      paymentMethod,
      customer: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName
      },
      payload
    });

    await prisma.paymentTransaction.update({
      where: { id: transaction.id },
      data: {
        paymentUrl: checkout.paymentUrl,
        providerToken: checkout.paymentToken,
        providerResponse: checkout.raw
      }
    });

    return {
      sessionId: transaction.id,
      planId: plan.id,
      paymentMethodId: paymentMethod.id,
      provider: "cinetpay",
      transactionId: transaction.reference,
      status: "pending",
      paymentUrl: checkout.paymentUrl,
      nextStep: "Redirection vers le guichet de paiement securise."
    };
  } catch (error) {
    await prisma.paymentTransaction.update({
      where: { id: transaction.id },
      data: {
        status: "ERROR",
        providerResponse: {
          message: error instanceof Error ? error.message : "Unknown payment error"
        }
      }
    });

    throw error;
  }
}

export async function syncPaymentStatusFromProvider(reference: string, webhookPayload?: Record<string, string>, isValidHmac = false) {
  const prisma = requirePrismaClient();
  const transaction = await prisma.paymentTransaction.findUnique({
    where: { reference }
  });

  if (!transaction) {
    return null;
  }

  const verification = await verifyCinetPayTransaction(reference);
  const nextStatus = mapCinetPayStatus(verification);

  await prisma.paymentWebhookEvent.create({
    data: {
      provider: "CINETPAY",
      eventType: webhookPayload ? "notification" : "manual_check",
      reference,
      isValidHmac,
      payload: webhookPayload || verification,
      transactionId: transaction.id
    }
  });

  await prisma.paymentTransaction.update({
    where: { id: transaction.id },
    data: {
      status:
        nextStatus === "accepted"
          ? "ACCEPTED"
          : nextStatus === "waiting_customer"
            ? "WAITING_CUSTOMER"
            : nextStatus === "refused"
              ? "REFUSED"
              : nextStatus === "cancelled"
                ? "CANCELLED"
                : "ERROR",
      providerMethod: verification.data?.payment_method || transaction.providerMethod,
      providerResponse: verification
    }
  });

  if (nextStatus === "accepted") {
    await activateSubscriptionFromPayment(transaction.id);
  }

  return prisma.paymentTransaction.findUnique({
    where: { id: transaction.id }
  });
}
