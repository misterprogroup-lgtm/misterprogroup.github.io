import { createHmac, randomUUID } from "node:crypto";

import { env, isCinetPayConfigured } from "@/lib/env";
import type { CheckoutPayload, PaymentMethod } from "@/lib/types";

const CINETPAY_INIT_URL = "https://api-checkout.cinetpay.com/v2/payment";
const CINETPAY_CHECK_URL = "https://api-checkout.cinetpay.com/v2/payment/check";

type CinetPayCheckoutResponse = {
  code?: string;
  message?: string;
  description?: string;
  data?: {
    payment_token?: string;
    payment_url?: string;
  };
};

type CinetPayVerificationResponse = {
  code?: string;
  message?: string;
  description?: string;
  data?: {
    status?: string;
    payment_method?: string;
    amount?: string;
    currency?: string;
    operator_id?: string;
    payment_date?: string;
    fund_availability_date?: string;
  };
};

function getCheckoutChannel(method: PaymentMethod) {
  return method.channel === "card" ? "CREDIT_CARD" : "MOBILE_MONEY";
}

function getCustomerPhoneNumber(phoneNumber?: string) {
  if (!phoneNumber) {
    return "+2250707070707";
  }

  return phoneNumber.startsWith("+") ? phoneNumber : `+225${phoneNumber.replace(/\D/g, "")}`;
}

function buildNotificationSignatureSource(payload: Record<string, string>) {
  const orderedKeys = [
    "cpm_site_id",
    "cpm_trans_id",
    "cpm_trans_date",
    "cpm_amount",
    "cpm_currency",
    "signature",
    "payment_method",
    "cel_phone_num",
    "cpm_phone_prefixe",
    "cpm_language",
    "cpm_version",
    "cpm_payment_config",
    "cpm_page_action",
    "cpm_custom",
    "cpm_designation",
    "cpm_error_message"
  ];

  return orderedKeys.map((key) => payload[key] || "").join("");
}

export function buildCheckoutReference() {
  return `NGOWA-${randomUUID().slice(0, 8).toUpperCase()}`;
}

export async function initializeCinetPayCheckout(input: {
  reference: string;
  amountFcfa: number;
  description: string;
  paymentMethod: PaymentMethod;
  customer: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
  };
  payload: CheckoutPayload;
}) {
  if (!isCinetPayConfigured()) {
    throw new Error("CINETPAY_NOT_CONFIGURED");
  }

  const requestBody = {
    apikey: env.cinetpayApiKey,
    site_id: env.cinetpaySiteId,
    transaction_id: input.reference,
    amount: input.amountFcfa,
    currency: "XOF",
    description: input.description,
    notify_url: `${env.siteUrl}/api/payments/cinetpay/notify`,
    return_url: `${env.siteUrl}/api/payments/cinetpay/return?transactionId=${input.reference}`,
    channels: getCheckoutChannel(input.paymentMethod),
    lang: "fr",
    metadata: JSON.stringify({
      userId: input.customer.id,
      email: input.customer.email,
      methodId: input.paymentMethod.id
    }),
    invoice_data: {
      Offre: input.description,
      Plateforme: "NgowaMix",
      Methode: input.paymentMethod.label
    },
    customer_id: input.customer.id,
    customer_name: input.customer.lastName,
    customer_surname: input.customer.firstName,
    customer_email: input.customer.email,
    customer_phone_number: getCustomerPhoneNumber(input.payload.phoneNumber),
    customer_address: env.defaultCustomerCity,
    customer_city: env.defaultCustomerCity,
    customer_country: env.defaultCustomerCountry,
    customer_state: env.defaultCustomerState,
    customer_zip_code: env.defaultCustomerZipCode
  };

  const response = await fetch(CINETPAY_INIT_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(requestBody)
  });

  const result = (await response.json()) as CinetPayCheckoutResponse;

  if (!response.ok || !result.data?.payment_url) {
    throw new Error(result.description || result.message || "CinetPay checkout initialization failed.");
  }

  return {
    paymentToken: result.data.payment_token || null,
    paymentUrl: result.data.payment_url,
    raw: result
  };
}

export async function verifyCinetPayTransaction(reference: string) {
  if (!isCinetPayConfigured()) {
    throw new Error("CINETPAY_NOT_CONFIGURED");
  }

  const response = await fetch(CINETPAY_CHECK_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      apikey: env.cinetpayApiKey,
      site_id: env.cinetpaySiteId,
      transaction_id: reference
    })
  });

  const result = (await response.json()) as CinetPayVerificationResponse;

  if (!response.ok) {
    throw new Error(result.description || result.message || "Unable to verify CinetPay transaction.");
  }

  return result;
}

export function mapCinetPayStatus(result: CinetPayVerificationResponse) {
  const providerStatus = result.data?.status || "";
  const code = result.code || "";

  if (providerStatus === "ACCEPTED" || code === "00") {
    return "accepted" as const;
  }

  if (
    providerStatus.startsWith("WAITING") ||
    code === "623" ||
    code === "662" ||
    code === "663"
  ) {
    return "waiting_customer" as const;
  }

  if (
    providerStatus === "REFUSED" ||
    providerStatus === "REFUSE" ||
    code === "600" ||
    code === "602" ||
    code === "604" ||
    code === "606"
  ) {
    return "refused" as const;
  }

  if (code === "627") {
    return "cancelled" as const;
  }

  return "error" as const;
}

export function verifyCinetPayNotificationHmac(payload: Record<string, string>, receivedToken: string | null) {
  if (!receivedToken || !env.cinetpaySecretKey) {
    return false;
  }

  const source = buildNotificationSignatureSource(payload);
  const generatedToken = createHmac("sha256", env.cinetpaySecretKey).update(source).digest("hex");

  return generatedToken === receivedToken;
}
