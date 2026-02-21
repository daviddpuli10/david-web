import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { baseProcedure } from "~/server/trpc/main";
import { verifyAuth } from "~/server/utils/auth";
import { db } from "~/server/db";

export const deleteCVExperience = baseProcedure
  .input(
    z.object({
      id: z.number(),
    })
  )
  .mutation(async ({ input, ctx }) => {
    await verifyAuth(ctx.req);

    const existing = await db.cVExperience.findUnique({
      where: { id: input.id },
    });

    if (!existing) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Experience entry not found",
      });
    }

    await db.cVExperience.delete({
      where: { id: input.id },
    });

    return { success: true };
  });
