import { z } from "zod";
import { baseProcedure } from "~/server/trpc/main";
import { verifyAuth } from "~/server/utils/auth";
import { db } from "~/server/db";

export const createCVCertification = baseProcedure
  .input(
    z.object({
      name: z.string().min(1, "Name is required"),
      order: z.number().default(0),
    })
  )
  .mutation(async ({ input, ctx }) => {
    await verifyAuth(ctx.req);

    const certification = await db.cVCertification.create({
      data: {
        name: input.name,
        order: input.order,
      },
    });

    return certification;
  });
