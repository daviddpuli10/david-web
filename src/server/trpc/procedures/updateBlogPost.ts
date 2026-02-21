import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { baseProcedure } from "~/server/trpc/main";
import { verifyAuth } from "~/server/utils/auth";
import { db } from "~/server/db";

export const updateBlogPost = baseProcedure
  .input(
    z.object({
      id: z.number(),
      title: z.string().min(1, "Title is required"),
      slug: z.string().min(1, "Slug is required"),
      excerpt: z.string().min(1, "Excerpt is required"),
      content: z.string().min(1, "Content is required"),
      category: z.string().min(1, "Category is required"),
      image: z.string().optional(),
      author: z.string(),
      readTime: z.string(),
      featured: z.boolean(),
      published: z.boolean(),
    })
  )
  .mutation(async ({ input, ctx }) => {
    await verifyAuth(ctx.req);

    const existingPost = await db.blogPost.findUnique({
      where: { id: input.id },
    });

    if (!existingPost) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "Blog post not found",
      });
    }

    const post = await db.blogPost.update({
      where: { id: input.id },
      data: {
        title: input.title,
        slug: input.slug,
        excerpt: input.excerpt,
        content: input.content,
        category: input.category,
        image: input.image,
        author: input.author,
        readTime: input.readTime,
        featured: input.featured,
        published: input.published,
        publishedAt: input.published && !existingPost.published ? new Date() : existingPost.publishedAt,
      },
    });

    return post;
  });
