import { baseProcedure } from "~/server/trpc/main";
import { db } from "~/server/db";

export const getPortfolioReturns = baseProcedure.query(async () => {
  const returns = await db.portfolioReturns.findMany({
    orderBy: { date: "asc" },
  });

  return returns;
});
