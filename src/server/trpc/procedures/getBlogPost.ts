import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { baseProcedure } from "~/server/trpc/main";
import { db } from "~/server/db";

export const getBlogPost = baseProcedure
  .input(z.object({ id: z.number() }))
  .query(async ({ input }) => {
    const post = await db.blogPost.findUnique({
      where: { id: input.id },
    });

    if (!post) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Blog post not found",
      });
    }

    return post;
  });
