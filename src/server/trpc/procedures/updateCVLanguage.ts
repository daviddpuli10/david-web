import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { baseProcedure } from "~/server/trpc/main";
import { verifyAuth } from "~/server/utils/auth";
import { db } from "~/server/db";

export const updateCVLanguage = baseProcedure
  .input(
    z.object({
      id: z.number(),
      language: z.string().min(1, "Language is required"),
      level: z.string().min(1, "Level is required"),
      order: z.number(),
    })
  )
  .mutation(async ({ input, ctx }) => {
    await verifyAuth(ctx.req);

    const existing = await db.cVLanguage.findUnique({
      where: { id: input.id },
    });

    if (!existing) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Language entry not found",
      });
    }

    const language = await db.cVLanguage.update({
      where: { id: input.id },
      data: {
        language: input.language,
        level: input.level,
        order: input.order,
      },
    });

    return language;
  });
