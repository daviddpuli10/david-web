import { z } from "zod";
import { baseProcedure } from "~/server/trpc/main";
import { verifyAuth } from "~/server/utils/auth";
import { db } from "~/server/db";

export const createCVEducation = baseProcedure
  .input(
    z.object({
      institution: z.string().min(1, "Institution is required"),
      location: z.string().min(1, "Location is required"),
      period: z.string().min(1, "Period is required"),
      degree: z.string().min(1, "Degree is required"),
      details: z.array(z.string()),
      order: z.number().default(0),
    })
  )
  .mutation(async ({ input, ctx }) => {
    await verifyAuth(ctx.req);

    const education = await db.cVEducation.create({
      data: {
        institution: input.institution,
        location: input.location,
        period: input.period,
        degree: input.degree,
        details: input.details,
        order: input.order,
      },
    });

    return education;
  });
