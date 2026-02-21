import { z } from "zod";
import { baseProcedure } from "~/server/trpc/main";
import { verifyAuth } from "~/server/utils/auth";
import { db } from "~/server/db";

export const createBlogPost = baseProcedure
  .input(
    z.object({
      title: z.string().min(1, "Title is required"),
      slug: z.string().min(1, "Slug is required"),
      excerpt: z.string().min(1, "Excerpt is required"),
      content: z.string().min(1, "Content is required"),
      category: z.string().min(1, "Category is required"),
      image: z.string().optional(),
      author: z.string().default("David Pulido"),
      readTime: z.string().default("5 min"),
      featured: z.boolean().default(false),
      published: z.boolean().default(false),
    })
  )
  .mutation(async ({ input, ctx }) => {
    await verifyAuth(ctx.req);

    const post = await db.blogPost.create({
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
        publishedAt: input.published ? new Date() : null,
      },
    });

    return post;
  });
