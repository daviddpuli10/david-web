import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { baseProcedure } from "~/server/trpc/main";
import { db } from "~/server/db";

export const getPortfolioPosition = baseProcedure
  .input(z.object({ ticker: z.string() }))
  .query(async ({ input }) => {
    const position = await db.portfolioPosition.findUnique({
      where: { ticker: input.ticker },
    });

    if (!position) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Portfolio position not found",
      });
    }

    return position;
  });
