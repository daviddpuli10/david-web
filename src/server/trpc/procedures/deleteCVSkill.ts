import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { baseProcedure } from "~/server/trpc/main";
import { verifyAuth } from "~/server/utils/auth";
import { db } from "~/server/db";

export const deleteCVSkill = baseProcedure
  .input(
    z.object({
      id: z.number(),
    })
  )
  .mutation(async ({ input, ctx }) => {
    await verifyAuth(ctx.req);

    const existing = await db.cVSkill.findUnique({
      where: { id: input.id },
    });

    if (!existing) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Skill entry not found",
      });
    }

    await db.cVSkill.delete({
      where: { id: input.id },
    });

    return { success: true };
  });
