import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { baseProcedure } from "~/server/trpc/main";
import { verifyAuth } from "~/server/utils/auth";
import { db } from "~/server/db";

export const updateCVActivity = baseProcedure
  .input(
    z.object({
      id: z.number(),
      title: z.string().min(1, "Title is required"),
      period: z.string().min(1, "Period is required"),
      description: z.array(z.string()),
      order: z.number(),
    })
  )
  .mutation(async ({ input, ctx }) => {
    await verifyAuth(ctx.req);

    const existing = await db.cVActivity.findUnique({
      where: { id: input.id },
    });

    if (!existing) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Activity entry not found",
      });
    }

    const activity = await db.cVActivity.update({
      where: { id: input.id },
      data: {
        title: input.title,
        period: input.period,
        description: input.description,
        order: input.order,
      },
    });

    return activity;
  });
