import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { baseProcedure } from "~/server/trpc/main";
import { verifyAuth } from "~/server/utils/auth";
import { db } from "~/server/db";

export const deletePortfolioPosition = baseProcedure
  .input(
    z.object({
      id: z.number(),
    })
  )
  .mutation(async ({ input, ctx }) => {
    await verifyAuth(ctx.req);

    const position = await db.portfolioPosition.findUnique({
      where: { id: input.id },
    });

    if (!position) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Portfolio position not found",
      });
    }

    await db.portfolioPosition.delete({
      where: { id: input.id },
    });

    return { success: true };
  });
