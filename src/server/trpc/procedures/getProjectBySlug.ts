import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { baseProcedure } from "~/server/trpc/main";
import { db } from "~/server/db";

export const getProjectBySlug = baseProcedure
  .input(z.object({ slug: z.string() }))
  .query(async ({ input }) => {
    const project = await db.project.findUnique({
      where: { slug: input.slug },
    });

    if (!project || !project.published) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Project not found",
      });
    }

    return project;
  });
