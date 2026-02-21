import { z } from "zod";
import { baseProcedure } from "~/server/trpc/main";
import { verifyAuth } from "~/server/utils/auth";
import { minioClient } from "~/server/minio";

export const generateUploadUrl = baseProcedure
  .input(
    z.object({
      bucket: z.enum(["blog-images", "project-images", "project-documents"]),
      fileName: z.string(),
    })
  )
  .mutation(async ({ input, ctx }) => {
    await verifyAuth(ctx.req);

    const objectName = `${Date.now()}-${input.fileName}`;
    const uploadUrl = await minioClient.presignedPutObject(
      input.bucket,
      objectName,
      60 * 60 // 1 hour expiry
    );

    return {
      uploadUrl,
      objectName,
      fullPath: `${input.bucket}/${objectName}`,
    };
  });
