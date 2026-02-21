import { Calendar, Clock, Tag, ArrowRight, TrendingUp } from "lucide-react";
import { useState } from "react";
import { useTRPC } from "~/trpc/react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";

export function BlogContent() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const trpc = useTRPC();

  const blogPostsQuery = useQuery(trpc.listBlogPosts.queryOptions({ publishedOnly: false }));
  const articles = blogPostsQuery.data || [];

  const categories = [
    "All",
    "Equity Research",
    "Quantitative",
    "Macro & Markets",
    "Investment Ideas",
    "Book Notes",
  ];

  const filteredArticles = articles.filter(
    (article) => selectedCategory === "All" || article.category === selectedCategory
  );

  const featuredArticle = filteredArticles.find((a) => a.featured);
  const regularArticles = filteredArticles.filter((a) => !a.featured);

  return (
    <div id="blog">
      {/* Hero Section */}
      <section className="bg-brand-navy text-brand-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-sans font-medium tracking-wider uppercase text-brand-green-light mb-3">
            Research & Commentary
          </p>
          <h1 className="text-5xl font-serif font-bold mb-6">Market Insights</h1>
          <p className="text-xl text-brand-off-white max-w-3xl font-sans">
            Original analysis, investment ideas, and notes on books that shaped how I think about markets.
          </p>
        </div>
      </section>

      {/* Featured Article */}
      {featuredArticle && (
        <section className="py-12 bg-brand-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="bg-brand-off-white rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="relative h-64 lg:h-auto bg-gradient-to-br from-gray-900 to-brand-navy">
                  {featuredArticle.image ? (
                    <img
                      src={featuredArticle.image}
                      alt={featuredArticle.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center p-8">
                      {/* Financial Chart Placeholder - Abstract Visual */}
                      <div className="w-full h-full font-mono text-xs opacity-60">
                        <div className="space-y-3">
                          {/* Chart Header */}
                          <div className="border-b border-green-400/30 pb-2">
                            <div className="text-green-400 text-xs mb-1">EU BANKS P/B RATIO</div>
                            <div className="text-white font-bold">Historical Trading Range</div>
                          </div>
                          
                          {/* Chart Lines */}
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <div className="w-12 text-gray-400">2.0x</div>
                              <div className="flex-1 h-px bg-gray-600"></div>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-12 text-gray-400">1.5x</div>
                              <div className="flex-1 h-px bg-gray-600"></div>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-12 text-green-400">1.0x</div>
                              <div className="flex-1 h-px bg-green-400/50"></div>
                              <div className="text-green-400 text-[10px]">Book Value</div>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-12 text-red-400">0.7x</div>
                              <div className="flex-1 h-px bg-red-400/50"></div>
                              <div className="text-red-400 text-[10px]">Current Avg</div>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-12 text-gray-400">0.5x</div>
                              <div className="flex-1 h-px bg-gray-600"></div>
                            </div>
                          </div>

                          {/* Metrics */}
                          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-green-400/30">
                            <div>
                              <div className="text-gray-400 text-[9px]">ROE</div>
                              <div className="text-white font-bold">8.2%</div>
                            </div>
                            <div>
                              <div className="text-gray-400 text-[9px]">CET1</div>
                              <div className="text-white font-bold">14.1%</div>
                            </div>
                            <div>
                              <div className="text-gray-400 text-[9px]">NIM</div>
                              <div className="text-white font-bold">1.8%</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  <div className="absolute top-4 left-4">
                    <span className={`px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 ${
                      featuredArticle.published 
                        ? "bg-brand-green text-white"
                        : "bg-gray-200 text-gray-600 border border-gray-300"
                    }`}>
                      {featuredArticle.published ? (
                        <>
                          <TrendingUp className="h-4 w-4" />
                          Featured
                        </>
                      ) : (
                        "COMING SOON"
                      )}
                    </span>
                  </div>
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-4 flex-wrap">
                    <span className="inline-flex items-center gap-1 text-sm font-semibold px-3 py-1.5 rounded-full bg-gray-200 text-gray-600 border border-gray-300 uppercase tracking-wider">
                      <Tag className="h-4 w-4" />
                      {featuredArticle.category}
                    </span>
                    <span className="text-sm text-brand-text-secondary flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {new Date(featuredArticle.createdAt).toLocaleDateString("es-ES", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                    <span className="text-sm text-brand-text-secondary flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {featuredArticle.readTime}
                    </span>
                  </div>
                  <h2 className="text-3xl lg:text-4xl font-serif font-bold text-brand-navy mb-4">
                    {featuredArticle.title}
                  </h2>
                  <p className="text-lg text-brand-text-secondary mb-6 leading-relaxed font-sans">
                    {featuredArticle.excerpt}
                  </p>
                  {featuredArticle.published ? (
                    <Link
                      to="/blog/$slug"
                      params={{ slug: featuredArticle.slug }}
                      className="inline-flex items-center gap-2 bg-brand-green text-white px-6 py-3 rounded-lg font-semibold font-sans transition-all duration-200 shadow-sm hover:shadow-md hover:bg-brand-green-light w-fit"
                    >
                      Read Article <ArrowRight className="h-5 w-5" />
                    </Link>
                  ) : (
                    <button
                      disabled
                      className="inline-flex items-center gap-2 bg-gray-200 text-gray-500 px-6 py-3 rounded-lg font-semibold font-sans cursor-not-allowed w-fit"
                    >
                      Read Article <ArrowRight className="h-5 w-5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Category Filter */}
      <section className="py-8 bg-brand-off-white border-b border-gray-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-200 ${
                  selectedCategory === category
                    ? "bg-brand-green text-brand-white"
                    : "bg-brand-white text-brand-charcoal hover:bg-brand-green hover:text-brand-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-20 bg-brand-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {blogPostsQuery.isLoading ? (
            <div className="text-center py-12">
              <p className="text-brand-text-secondary">Loading insights...</p>
            </div>
          ) : regularArticles.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-brand-text-secondary">
                {selectedCategory === "All"
                  ? "No insights available yet."
                  : "No insights in this category yet."}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularArticles.map((article) => (
                <div
                  key={article.id}
                  className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group border border-gray-200"
                >
                  <div className="relative overflow-hidden h-48 bg-gradient-to-br from-gray-100 to-gray-200">
                    {article.image ? (
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="text-gray-400">
                          <Tag className="h-12 w-12" />
                        </div>
                      </div>
                    )}
                    <div className="absolute top-4 left-4">
                      <span className="bg-gray-200 text-gray-600 border border-gray-300 px-3 py-1 rounded-full font-bold text-xs uppercase tracking-wider">
                        {article.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3 text-xs text-brand-text-secondary">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(article.createdAt).toLocaleDateString("es-ES", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {article.readTime}
                      </span>
                    </div>
                    <h3 className="text-xl font-serif font-bold text-brand-navy mb-3 group-hover:text-brand-green transition-colors leading-tight">
                      {article.title}
                    </h3>
                    <p className="text-brand-text-secondary mb-4 leading-relaxed line-clamp-3 font-sans text-sm">
                      {article.excerpt}
                    </p>
                    
                    {article.published ? (
                      <Link
                        to="/blog/$slug"
                        params={{ slug: article.slug }}
                        className="text-brand-green font-semibold hover:underline flex items-center gap-2"
                      >
                        Read Article <ArrowRight className="h-4 w-4" />
                      </Link>
                    ) : (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Clock className="h-4 w-4" />
                          <span className="font-medium">Coming Soon</span>
                        </div>
                        <button
                          disabled
                          className="w-full inline-flex items-center justify-center gap-2 bg-gray-200 text-gray-500 px-5 py-2.5 rounded-lg font-semibold font-sans text-sm cursor-not-allowed"
                        >
                          Read Article
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
