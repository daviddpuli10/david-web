import { z } from "zod";
import { baseProcedure } from "~/server/trpc/main";
import { verifyAuth } from "~/server/utils/auth";
import { db } from "~/server/db";

export const createCVExperience = baseProcedure
  .input(
    z.object({
      position: z.string().min(1, "Position is required"),
      company: z.string().min(1, "Company is required"),
      location: z.string().min(1, "Location is required"),
      period: z.string().min(1, "Period is required"),
      achievements: z.array(z.string()),
      order: z.number().default(0),
    })
  )
  .mutation(async ({ input, ctx }) => {
    await verifyAuth(ctx.req);

    const experience = await db.cVExperience.create({
      data: {
        position: input.position,
        company: input.company,
        location: input.location,
        period: input.period,
        achievements: input.achievements,
        order: input.order,
      },
    });

    return experience;
  });
