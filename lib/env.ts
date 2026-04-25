export const env = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  authSecret: process.env.AUTH_SECRET || "ngowamix-dev-secret-change-me",
  databaseUrl: process.env.DATABASE_URL || "",
  s3Region: process.env.AWS_REGION || "",
  s3AccessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
  s3SecretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
  s3Bucket: process.env.AWS_S3_BUCKET || "",
  cinetpayApiKey: process.env.CINETPAY_API_KEY || "",
  cinetpaySiteId: process.env.CINETPAY_SITE_ID || "",
  cinetpaySecretKey: process.env.CINETPAY_SECRET_KEY || "",
  defaultCustomerCity: process.env.DEFAULT_CUSTOMER_CITY || "Abidjan",
  defaultCustomerCountry: process.env.DEFAULT_CUSTOMER_COUNTRY || "CI",
  defaultCustomerState: process.env.DEFAULT_CUSTOMER_STATE || "ABJ",
  defaultCustomerZipCode: process.env.DEFAULT_CUSTOMER_ZIP_CODE || "00000"
};

export function isDatabaseConfigured() {
  return Boolean(env.databaseUrl);
}

export function isS3Configured() {
  return Boolean(env.s3Region && env.s3AccessKeyId && env.s3SecretAccessKey && env.s3Bucket);
}

export function isCinetPayConfigured() {
  return Boolean(env.cinetpayApiKey && env.cinetpaySiteId && env.cinetpaySecretKey);
}
