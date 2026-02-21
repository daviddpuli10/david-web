import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { baseProcedure } from "~/server/trpc/main";
import { db } from "~/server/db";

export const getProject = baseProcedure
  .input(z.object({ id: z.number() }))
  .query(async ({ input }) => {
    const project = await db.project.findUnique({
      where: { id: input.id },
    });

    if (!project) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Project not found",
      });
    }

    return project;
  });
