import { createFileRoute, Link } from "@tanstack/react-router";
import { useTRPC } from "~/trpc/react";
import { useQuery } from "@tanstack/react-query";
import { PageLayout } from "~/components/PageLayout";
import { ArrowLeft, Calendar, Clock, Tag, User, Linkedin, ArrowRight } from "lucide-react";
import Markdown from "markdown-to-jsx";

export const Route = createFileRoute("/blog/$slug")({
  component: BlogPostPage,
});

function BlogPostPage() {
  const { slug } = Route.useParams();
  const trpc = useTRPC();

  const postsQuery = useQuery(trpc.listBlogPosts.queryOptions({ publishedOnly: true }));
  const post = postsQuery.data?.find((p) => p.slug === slug);

  if (postsQuery.isLoading) {
    return (
      <PageLayout>
        <div className="py-12 text-center">
          <p className="text-gray-600">Loading article...</p>
        </div>
      </PageLayout>
    );
  }

  if (!post) {
    return (
      <PageLayout>
        <div className="py-12 text-center">
          <p className="text-red-600 mb-4">Article not found</p>
          <Link to="/blog" className="text-brand-green hover:underline">
            Back to Insights
          </Link>
        </div>
      </PageLayout>
    );
  }

  // Get related articles (same category, excluding current)
  const relatedArticles = postsQuery.data
    ?.filter((p) => p.category === post.category && p.slug !== post.slug && p.published)
    .slice(0, 2) || [];

  return (
    <PageLayout>
      {/* Dark Hero Band - Article Context */}
      <div className="bg-brand-navy text-brand-white py-6">
        <div className="mx-auto max-w-[680px] px-6 sm:px-12">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-brand-off-white hover:text-brand-green transition-colors duration-200 text-sm font-medium"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Insights
          </Link>
          
          {/* Metadata Row */}
          <div className="flex flex-wrap items-center gap-4 mt-4">
            <span className="inline-flex items-center gap-2 bg-brand-green text-white px-3 py-1.5 rounded-full font-semibold text-xs uppercase tracking-wider">
              <Tag className="h-3 w-3" />
              {post.category}
            </span>
            <span className="flex items-center gap-2 text-sm text-brand-off-white">
              <Calendar className="h-4 w-4" />
              {new Date(post.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
            <span className="flex items-center gap-2 text-sm text-brand-off-white">
              <Clock className="h-4 w-4" />
              {post.readTime} read
            </span>
          </div>
        </div>
      </div>

      {/* Main Article Container - White Background */}
      <div className="bg-white">
        <div className="mx-auto max-w-[680px] px-6 sm:px-12 py-10">
          {/* Article Title */}
          <h1 className="font-serif font-bold text-[42px] leading-[1.2] text-brand-charcoal mb-6 sm:text-[42px] text-[28px]">
            {post.title}
          </h1>

          {/* Author Byline */}
          <div className="flex items-center gap-3 mb-7">
            <div className="w-10 h-10 rounded-full bg-brand-green flex items-center justify-center text-white font-bold text-sm">
              DP
            </div>
            <div>
              <p className="text-base font-semibold text-brand-charcoal">{post.author}</p>
              <p className="text-sm text-gray-500">
                Equity Analyst @ Arcanix Fund · Audit Intern @ PwC Financial Services
              </p>
            </div>
          </div>

          {/* Horizontal Divider */}
          <div className="h-px bg-gray-300 mb-7" />

          {/* Abstract Block */}
          {post.excerpt && (
            <div className="bg-gray-50 border-l-[3px] border-brand-green px-5 py-4 mb-7">
              <p className="text-[17px] italic text-gray-600 leading-relaxed">
                {post.excerpt}
              </p>
            </div>
          )}

          {/* Featured Image */}
          {post.image && (
            <div className="mb-10 rounded-lg overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-auto object-cover"
              />
            </div>
          )}

          {/* Article Content */}
          <article className="prose prose-lg max-w-none">
            <Markdown>{post.content}</Markdown>
          </article>

          {/* End of Article Section */}
          <div className="mt-16 pt-8 border-t border-gray-300">
            {/* Author Card */}
            <div className="flex items-start gap-4 mb-8 p-6 bg-gray-50 rounded-lg">
              <div className="w-16 h-16 rounded-full bg-brand-green flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                DP
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-brand-charcoal mb-1">
                  {post.author}
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  Equity Analyst @ Arcanix Fund · Audit Intern @ PwC Financial Services
                </p>
                <a
                  href="https://www.linkedin.com/in/david-pulido-garc%C3%ADa-5b0b68212/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-brand-green hover:text-brand-green-light font-semibold text-sm transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                  Connect on LinkedIn
                </a>
              </div>
            </div>

            {/* Back to Insights Link */}
            <div className="mb-8">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-brand-green hover:text-brand-green-light font-semibold transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
                Back to Insights
              </Link>
            </div>

            {/* Related Articles */}
            {relatedArticles.length > 0 && (
              <div>
                <h3 className="text-xl font-bold text-brand-charcoal mb-4">
                  Related Articles
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedArticles.map((article) => (
                    <Link
                      key={article.id}
                      to="/blog/$slug"
                      params={{ slug: article.slug }}
                      className="group p-4 border border-gray-200 rounded-lg hover:border-brand-green hover:shadow-md transition-all duration-200"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-semibold text-gray-500 uppercase">
                          {article.category}
                        </span>
                        <span className="text-xs text-gray-400">·</span>
                        <span className="text-xs text-gray-500">
                          {article.readTime} read
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-brand-charcoal group-hover:text-brand-green transition-colors mb-2 line-clamp-2">
                        {article.title}
                      </h4>
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center gap-1 mt-3 text-brand-green text-sm font-semibold">
                        Read article
                        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
