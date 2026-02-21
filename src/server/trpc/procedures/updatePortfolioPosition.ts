import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { baseProcedure } from "~/server/trpc/main";
import { verifyAuth } from "~/server/utils/auth";
import { db } from "~/server/db";

export const updatePortfolioPosition = baseProcedure
  .input(
    z.object({
      id: z.number(),
      ticker: z.string().min(1, "Ticker is required"),
      name: z.string().min(1, "Name is required"),
      category: z.string().min(1, "Category is required"),
      country: z.string().min(1, "Country is required"),
      quantity: z.number().positive("Quantity must be positive"),
      avg_buy_price: z.number().positive("Average buy price must be positive"),
      take_profit: z.number().positive().optional(),
      stop_loss: z.number().positive().optional(),
      explanation: z.string(),
      is_closed: z.boolean().optional(),
    })
  )
  .mutation(async ({ input, ctx }) => {
    await verifyAuth(ctx.req);

    const existingPosition = await db.portfolioPosition.findUnique({
      where: { id: input.id },
    });

    if (!existingPosition) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Portfolio position not found",
      });
    }

    const position = await db.portfolioPosition.update({
      where: { id: input.id },
      data: {
        ticker: input.ticker,
        name: input.name,
        category: input.category,
        country: input.country,
        quantity: input.quantity,
        avg_buy_price: input.avg_buy_price,
        take_profit: input.take_profit,
        stop_loss: input.stop_loss,
        explanation: input.explanation,
        is_closed: input.is_closed,
      },
    });

    return position;
  });
