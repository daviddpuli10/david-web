import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { baseProcedure } from "~/server/trpc/main";
import { verifyAuth } from "~/server/utils/auth";
import { db } from "~/server/db";

export const updateCVEducation = baseProcedure
  .input(
    z.object({
      id: z.number(),
      institution: z.string().min(1, "Institution is required"),
      location: z.string().min(1, "Location is required"),
      period: z.string().min(1, "Period is required"),
      degree: z.string().min(1, "Degree is required"),
      details: z.array(z.string()),
      order: z.number(),
    })
  )
  .mutation(async ({ input, ctx }) => {
    await verifyAuth(ctx.req);

    const existing = await db.cVEducation.findUnique({
      where: { id: input.id },
    });

    if (!existing) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Education entry not found",
      });
    }

    const education = await db.cVEducation.update({
      where: { id: input.id },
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
