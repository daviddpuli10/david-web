import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { baseProcedure } from "~/server/trpc/main";
import { verifyAuth } from "~/server/utils/auth";
import { db } from "~/server/db";

export const updateProject = baseProcedure
  .input(
    z.object({
      id: z.number(),
      title: z.string().min(1, "Title is required"),
      slug: z.string().min(1, "Slug is required"),
      category: z.string().min(1, "Category is required"),
      client: z.string().min(1, "Client is required"),
      description: z.string().min(1, "Description is required"),
      challenge: z.string().min(1, "Challenge is required"),
      solution: z.array(z.string()).min(1, "At least one solution item is required"),
      results: z.array(
        z.object({
          metric: z.string(),
          value: z.string(),
          change: z.string(),
        })
      ),
      technologies: z.array(z.string()),
      image: z.string().optional(),
      icon: z.string(),
      documents: z.array(z.string()).optional(),
      published: z.boolean(),
      order: z.number().optional(),
    })
  )
  .mutation(async ({ input, ctx }) => {
    await verifyAuth(ctx.req);

    const existingProject = await db.project.findUnique({
      where: { id: input.id },
    });

    if (!existingProject) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Project not found",
      });
    }

    const project = await db.project.update({
      where: { id: input.id },
      data: {
        title: input.title,
        slug: input.slug,
        category: input.category,
        client: input.client,
        description: input.description,
        challenge: input.challenge,
        solution: input.solution,
        results: input.results,
        technologies: input.technologies,
        image: input.image,
        icon: input.icon,
        documents: input.documents || [],
        published: input.published,
        publishedAt: input.published && !existingProject.published ? new Date() : existingProject.publishedAt,
        order: input.order ?? existingProject.order,
      },
    });

    return project;
  });
