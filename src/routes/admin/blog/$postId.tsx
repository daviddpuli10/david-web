import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTRPC } from "~/trpc/react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuthStore } from "~/stores/authStore";
import { ImageUpload } from "~/components/ImageUpload";
import { MarkdownEditor } from "~/components/MarkdownEditor";
import { Save, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/admin/blog/$postId")({
  component: EditBlogPostPage,
});

const blogPostSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(1, "Slug is required"),
  excerpt: z.string().min(1, "Excerpt is required"),
  content: z.string().min(1, "Content is required"),
  category: z.string().min(1, "Category is required"),
  author: z.string(),
  readTime: z.string(),
  featured: z.boolean(),
  published: z.boolean(),
});

type BlogPostFormData = z.infer<typeof blogPostSchema>;

function EditBlogPostPage() {
  const { postId } = Route.useParams();
  const navigate = useNavigate();
  const trpc = useTRPC();
  const authStore = useAuthStore();
  const [image, setImage] = useState<string | null>(null);

  const postQuery = useQuery(trpc.getBlogPost.queryOptions({ id: parseInt(postId) }));
  const post = postQuery.data;

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset,
    watch,
  } = useForm<BlogPostFormData>({
    resolver: zodResolver(blogPostSchema),
  });

  useEffect(() => {
    if (post) {
      reset({
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        category: post.category,
        author: post.author,
        readTime: post.readTime,
        featured: post.featured,
        published: post.published,
      });
      setImage(post.image || null);
    }
  }, [post, reset]);

  const updateMutation = useMutation(
    trpc.updateBlogPost.mutationOptions({
      onSuccess: () => {
        toast.success("Blog post updated successfully!");
        void navigate({ to: "/admin/blog" });
      },
      onError: (error) => {
        toast.error(`Failed to update: ${error.message}`);
      },
    })
  );

  const onSubmit = (data: BlogPostFormData) => {
    updateMutation.mutate({
      id: parseInt(postId),
      ...data,
      image: image || undefined,
    });
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    setValue("slug", slug);
  };

  if (postQuery.isLoading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">Post not found</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <button
          onClick={() => navigate({ to: "/admin/blog" })}
          className="flex items-center gap-2 text-gray-600 hover:text-brand-blue-neon mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Blog Posts
        </button>
        <h1 className="text-3xl font-bold text-brand-black mb-2">Edit Blog Post</h1>
        <p className="text-gray-600">Update your article</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-brand-white-pure rounded-xl shadow-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label htmlFor="title" className="block text-sm font-semibold text-brand-black mb-2">
                Title *
              </label>
              <input
                id="title"
                type="text"
                {...register("title")}
                onChange={(e) => {
                  register("title").onChange(e);
                  handleTitleChange(e);
                }}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.title && (
                <p className="mt-2 text-sm text-red-600">{errors.title.message}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label htmlFor="slug" className="block text-sm font-semibold text-brand-black mb-2">
                Slug *
              </label>
              <input
                id="slug"
                type="text"
                {...register("slug")}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.slug && (
                <p className="mt-2 text-sm text-red-600">{errors.slug.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="category" className="block text-sm font-semibold text-brand-black mb-2">
                Category *
              </label>
              <select
                id="category"
                {...register("category")}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              >
                <option value="">Select category</option>
                <option value="Análisis de Mercado">Análisis de Mercado</option>
                <option value="Trading Cuantitativo">Trading Cuantitativo</option>
                <option value="Gestión de Riesgo">Gestión de Riesgo</option>
                <option value="Derivados">Derivados</option>
                <option value="Macroeconomía">Macroeconomía</option>
              </select>
              {errors.category && (
                <p className="mt-2 text-sm text-red-600">{errors.category.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="readTime" className="block text-sm font-semibold text-brand-black mb-2">
                Read Time
              </label>
              <input
                id="readTime"
                type="text"
                {...register("readTime")}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="author" className="block text-sm font-semibold text-brand-black mb-2">
                Author
              </label>
              <input
                id="author"
                type="text"
                {...register("author")}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="excerpt" className="block text-sm font-semibold text-brand-black mb-2">
                Excerpt *
              </label>
              <textarea
                id="excerpt"
                rows={3}
                {...register("excerpt")}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors resize-none"
              />
              {errors.excerpt && (
                <p className="mt-2 text-sm text-red-600">{errors.excerpt.message}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <MarkdownEditor
                label="Content *"
                placeholder="Write your blog post content here (supports Markdown)"
                rows={20}
                error={errors.content?.message}
                register={register("content")}
                value={watch("content") || ""}
              />
            </div>

            <div className="md:col-span-2">
              <ImageUpload
                bucket="blog-images"
                currentImage={image}
                onImageChange={setImage}
                label="Featured Image"
              />
            </div>

            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center gap-3">
                <input
                  id="featured"
                  type="checkbox"
                  {...register("featured")}
                  className="w-5 h-5 rounded border-gray-300 text-brand-blue-neon focus:ring-brand-blue-neon"
                />
                <label htmlFor="featured" className="text-sm font-semibold text-brand-black">
                  Featured Post
                </label>
              </div>

              <div className="flex items-center gap-3">
                <input
                  id="published"
                  type="checkbox"
                  {...register("published")}
                  className="w-5 h-5 rounded border-gray-300 text-brand-blue-neon focus:ring-brand-blue-neon"
                />
                <label htmlFor="published" className="text-sm font-semibold text-brand-black">
                  Published
                </label>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="submit"
            disabled={updateMutation.isPending}
            className="flex items-center gap-2 bg-brand-blue-neon text-brand-white-pure px-6 py-3 rounded-lg font-semibold hover:bg-brand-blue-dark transition-colors disabled:bg-gray-400"
          >
            {updateMutation.isPending ? (
              <>Saving...</>
            ) : (
              <>
                <Save className="h-5 w-5" />
                Update Post
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => navigate({ to: "/admin/blog" })}
            className="px-6 py-3 rounded-lg border-2 border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
