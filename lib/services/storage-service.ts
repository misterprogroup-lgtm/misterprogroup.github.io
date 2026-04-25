import { GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

import { env, isS3Configured } from "@/lib/env";
import type { StorageUploadPayload, StorageUploadResult } from "@/lib/types";

let s3Client: S3Client | null = null;

function sanitizeFileName(fileName: string) {
  return fileName.toLowerCase().replace(/[^a-z0-9.\-_]/g, "-");
}

function getS3Client() {
  if (!isS3Configured()) {
    return null;
  }

  if (!s3Client) {
    s3Client = new S3Client({
      region: env.s3Region,
      credentials: {
        accessKeyId: env.s3AccessKeyId,
        secretAccessKey: env.s3SecretAccessKey
      }
    });
  }

  return s3Client;
}

export function isStorageReady() {
  return isS3Configured();
}

export function buildStorageKey({ fileName, kind, trackId }: StorageUploadPayload) {
  return `ngowamix/${kind}/${trackId || "pending"}/${Date.now()}-${sanitizeFileName(fileName)}`;
}

export async function createPresignedUpload(payload: StorageUploadPayload): Promise<StorageUploadResult> {
  const client = getS3Client();

  if (!client) {
    throw new Error("STORAGE_NOT_CONFIGURED");
  }

  const storageKey = buildStorageKey(payload);
  const command = new PutObjectCommand({
    Bucket: env.s3Bucket,
    Key: storageKey,
    ContentType: payload.contentType
  });

  const expiresInSeconds = 15 * 60;
  const uploadUrl = await getSignedUrl(client, command, { expiresIn: expiresInSeconds });

  return {
    storageKey,
    uploadUrl,
    expiresInSeconds
  };
}

export async function createPresignedDownload(storageKey: string) {
  const client = getS3Client();

  if (!client) {
    return null;
  }

  const command = new GetObjectCommand({
    Bucket: env.s3Bucket,
    Key: storageKey
  });

  return getSignedUrl(client, command, { expiresIn: 60 * 10 });
}
