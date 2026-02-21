import { z } from "zod";
import { baseProcedure } from "~/server/trpc/main";
import { db } from "~/server/db";

export const listBlogPosts = baseProcedure
  .input(
    z
      .object({
        publishedOnly: z.boolean().optional(),
      })
      .optional()
  )
  .query(async ({ input }) => {
    const posts = await db.blogPost.findMany({
      where: input?.publishedOnly ? { published: true } : undefined,
      orderBy: { createdAt: "desc" },
    });

    return posts;
  });
