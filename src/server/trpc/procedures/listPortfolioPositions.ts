import { z } from "zod";
import { baseProcedure } from "~/server/trpc/main";
import { db } from "~/server/db";

export const listPortfolioPositions = baseProcedure
  .input(
    z
      .object({
        filter: z.enum(["active", "closed", "all"]).optional().default("active"),
      })
      .optional()
  )
  .query(async ({ input }) => {
    const filter = input?.filter ?? "active";

    const where =
      filter === "all"
        ? {}
        : filter === "closed"
          ? { is_closed: true }
          : { is_closed: false };

    const positions = await db.portfolioPosition.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    return positions;
  });
