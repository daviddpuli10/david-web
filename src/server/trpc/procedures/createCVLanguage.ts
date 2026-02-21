import { z } from "zod";
import { baseProcedure } from "~/server/trpc/main";
import { verifyAuth } from "~/server/utils/auth";
import { db } from "~/server/db";

export const createCVLanguage = baseProcedure
  .input(
    z.object({
      language: z.string().min(1, "Language is required"),
      level: z.string().min(1, "Level is required"),
      order: z.number().default(0),
    })
  )
  .mutation(async ({ input, ctx }) => {
    await verifyAuth(ctx.req);

    const language = await db.cVLanguage.create({
      data: {
        language: input.language,
        level: input.level,
        order: input.order,
      },
    });

    return language;
  });
