import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { baseProcedure } from "~/server/trpc/main";
import { verifyAuth } from "~/server/utils/auth";
import { db } from "~/server/db";

export const updateCVExperience = baseProcedure
  .input(
    z.object({
      id: z.number(),
      position: z.string().min(1, "Position is required"),
      company: z.string().min(1, "Company is required"),
      location: z.string().min(1, "Location is required"),
      period: z.string().min(1, "Period is required"),
      achievements: z.array(z.string()),
      order: z.number(),
    })
  )
  .mutation(async ({ input, ctx }) => {
    await verifyAuth(ctx.req);

    const existing = await db.cVExperience.findUnique({
      where: { id: input.id },
    });

    if (!existing) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Experience entry not found",
      });
    }

    const experience = await db.cVExperience.update({
      where: { id: input.id },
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
