import { z } from "zod";
import { baseProcedure } from "~/server/trpc/main";
import { db } from "~/server/db";

export const listProjects = baseProcedure
  .input(
    z
      .object({
        publishedOnly: z.boolean().optional(),
      })
      .optional()
  )
  .query(async ({ input }) => {
    const projects = await db.project.findMany({
      where: input?.publishedOnly ? { published: true } : undefined,
      orderBy: { order: "asc" },
    });

    return projects;
  });
