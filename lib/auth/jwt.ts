import { env } from "@/lib/env";
import type { AudienceTier, SessionUser, UserRole } from "@/lib/types";

const encoder = new TextEncoder();
const decoder = new TextDecoder();

export type SessionTokenPayload = {
  sub: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  tier: AudienceTier;
  tokenVersion: number;
  iat: number;
  exp: number;
};

function bytesToBase64Url(bytes: Uint8Array) {
  let binary = "";

  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }

  const base64 =
    typeof btoa !== "undefined" ? btoa(binary) : Buffer.from(bytes).toString("base64");

  return base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function stringToBase64Url(value: string) {
  return bytesToBase64Url(encoder.encode(value));
}

function base64UrlToBytes(value: string) {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const padding = (4 - (base64.length % 4 || 4)) % 4;
  const normalized = base64 + "=".repeat(padding);
  const binary =
    typeof atob !== "undefined"
      ? atob(normalized)
      : Buffer.from(normalized, "base64").toString("binary");

  const bytes = new Uint8Array(binary.length);

  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }

  return bytes;
}

async function importSecretKey() {
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(env.authSecret),
    {
      name: "HMAC",
      hash: "SHA-256"
    },
    false,
    ["sign", "verify"]
  );
}

export async function signSessionToken(payload: SessionTokenPayload) {
  const header = {
    alg: "HS256",
    typ: "JWT"
  };

  const encodedHeader = stringToBase64Url(JSON.stringify(header));
  const encodedPayload = stringToBase64Url(JSON.stringify(payload));
  const signaturePayload = `${encodedHeader}.${encodedPayload}`;
  const key = await importSecretKey();
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(signaturePayload));

  return `${signaturePayload}.${bytesToBase64Url(new Uint8Array(signature))}`;
}

export async function verifySessionToken(token: string) {
  const [encodedHeader, encodedPayload, encodedSignature] = token.split(".");

  if (!encodedHeader || !encodedPayload || !encodedSignature) {
    return null;
  }

  const key = await importSecretKey();
  const signaturePayload = `${encodedHeader}.${encodedPayload}`;
  const isValid = await crypto.subtle.verify(
    "HMAC",
    key,
    base64UrlToBytes(encodedSignature),
    encoder.encode(signaturePayload)
  );

  if (!isValid) {
    return null;
  }

  const payload = JSON.parse(decoder.decode(base64UrlToBytes(encodedPayload))) as SessionTokenPayload;

  if (payload.exp * 1000 <= Date.now()) {
    return null;
  }

  return payload;
}

export function sessionPayloadFromUser(user: SessionUser, ttlSeconds: number): SessionTokenPayload {
  const issuedAt = Math.floor(Date.now() / 1000);

  return {
    sub: user.id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    role: user.role,
    tier: user.tier,
    tokenVersion: user.tokenVersion,
    iat: issuedAt,
    exp: issuedAt + ttlSeconds
  };
}
