import { Client } from "minio";
import { env } from "./env";
import { getBaseUrl } from "./utils/base-url";

export const minioBaseUrl = getBaseUrl({ port: 9000 });

const minioInternalUrl = new URL(env.MINIO_INTERNAL_URL ?? minioBaseUrl);

export const minioClient = new Client({
  endPoint: minioInternalUrl.hostname,
  port: minioInternalUrl.port ? parseInt(minioInternalUrl.port) : undefined,
  useSSL: minioInternalUrl.protocol === "https:",
  accessKey: "admin",
  secretKey: env.ADMIN_PASSWORD,
});
