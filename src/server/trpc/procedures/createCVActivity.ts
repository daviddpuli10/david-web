import { z } from "zod";
import { baseProcedure } from "~/server/trpc/main";
import { verifyAuth } from "~/server/utils/auth";
import { db } from "~/server/db";

export const createCVActivity = baseProcedure
  .input(
    z.object({
      title: z.string().min(1, "Title is required"),
      period: z.string().min(1, "Period is required"),
      description: z.array(z.string()),
      order: z.number().default(0),
    })
  )
  .mutation(async ({ input, ctx }) => {
    await verifyAuth(ctx.req);

    const activity = await db.cVActivity.create({
      data: {
        title: input.title,
        period: input.period,
        description: input.description,
        order: input.order,
      },
    });

    return activity;
  });
