import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { baseProcedure } from "~/server/trpc/main";
import { verifyAuth } from "~/server/utils/auth";
import { db } from "~/server/db";

export const updateCVCertification = baseProcedure
  .input(
    z.object({
      id: z.number(),
      name: z.string().min(1, "Name is required"),
      order: z.number(),
    })
  )
  .mutation(async ({ input, ctx }) => {
    await verifyAuth(ctx.req);

    const existing = await db.cVCertification.findUnique({
      where: { id: input.id },
    });

    if (!existing) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Certification entry not found",
      });
    }

    const certification = await db.cVCertification.update({
      where: { id: input.id },
      data: {
        name: input.name,
        order: input.order,
      },
    });

    return certification;
  });
