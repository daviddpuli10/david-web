import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function InsightsSection() {
  // Featured post data
  const featuredPost = {
    tag: "EQUITY RESEARCH",
    title: "Why European Banks Trade Below Book — and Whether That's Justified",
    excerpt: "A look at the structural discount applied to EU financials: NIM dynamics, regulatory capital drag, and what a re-rating catalyst might look like.",
    metadata: "Financial Services · 8 min read",
    slug: "european-banks-below-book",
  };

  // Grid posts data
  const gridPosts = [
    {
      tag: "BOOK NOTES",
      title: "The Most Important Thing — Key Lessons from Howard Marks",
      excerpt: "Second-level thinking, risk, and market cycles: the mental models that changed how I evaluate investments.",
      slug: "howard-marks-most-important-thing",
    },
    {
      tag: "QUANTITATIVE",
      title: "Fama-French 5-Factor Model: What It Explains and What It Doesn't",
      excerpt: "A practical breakdown of the five-factor framework and its implications for stock selection in European markets.",
      slug: "fama-french-five-factor-model",
    },
    {
      tag: "MACRO & MARKETS",
      title: "Equity Risk Premiums: Damodaran's Framework Applied to Current Markets",
      excerpt: "Using Damodaran's ERP methodology to assess whether current market valuations make sense given the rate environment.",
      slug: "equity-risk-premiums-damodaran",
    },
    {
      tag: "INVESTMENT IDEAS",
      title: "Financial Crises and Credit Cycles: Patterns Worth Remembering",
      excerpt: "A study of historical financial crises and the recurring patterns in credit expansion, leverage, and contagion.",
      slug: "financial-crises-credit-cycles",
    },
  ];

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-sans font-medium tracking-wider uppercase text-brand-green mb-3">
            Research & Commentary
          </p>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-brand-navy mb-4">
            Market Insights
          </h2>
          <p className="text-lg lg:text-xl font-sans text-brand-text-secondary max-w-3xl mx-auto">
            Original analysis, investment ideas, and notes on books that shaped how I think about markets.
          </p>
        </div>

        {/* Featured Post - Hero Style */}
        <div className="mb-12">
          <div className="bg-brand-off-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Left Side - Image */}
              <div className="relative h-64 lg:h-auto bg-gradient-to-br from-gray-900 to-brand-navy">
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
              </div>

              {/* Right Side - Content */}
              <div className="p-8 lg:p-10 flex flex-col justify-center">
                {/* Tag */}
                <div className="mb-4">
                  <span className="inline-block px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gray-200 text-gray-600 border border-gray-300">
                    {featuredPost.tag}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-2xl lg:text-3xl font-serif font-bold text-brand-navy mb-4 leading-tight">
                  {featuredPost.title}
                </h3>

                {/* Excerpt */}
                <p className="text-base lg:text-lg font-sans text-brand-text-secondary leading-relaxed mb-6">
                  {featuredPost.excerpt}
                </p>

                {/* Metadata */}
                <div className="flex items-center gap-2 text-sm text-brand-text-secondary mb-6">
                  <span>{featuredPost.metadata}</span>
                </div>

                {/* CTA Button */}
                <div>
                  <Link
                    to="/blog/$slug"
                    params={{ slug: featuredPost.slug }}
                    className="inline-flex items-center gap-2 bg-brand-green text-white px-6 py-3 rounded-lg font-semibold font-sans transition-all duration-200 shadow-sm hover:shadow-md hover:bg-brand-green-light"
                  >
                    Read Article
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Post Grid - 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {gridPosts.map((post, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col h-full"
            >
              {/* Tag Badge */}
              <div className="mb-4">
                <span className="inline-block px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-gray-200 text-gray-600 border border-gray-300">
                  {post.tag}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-serif font-bold text-brand-navy mb-3 leading-tight">
                {post.title}
              </h3>

              {/* Excerpt */}
              <p className="text-sm font-sans text-brand-text-secondary leading-relaxed mb-6 flex-grow">
                {post.excerpt}
              </p>

              {/* Read Link */}
              <div className="mt-auto">
                <Link
                  to="/blog/$slug"
                  params={{ slug: post.slug }}
                  className="w-full inline-flex items-center justify-center gap-2 bg-brand-green text-white px-5 py-2.5 rounded-lg font-semibold font-sans text-sm transition-all duration-200 hover:bg-brand-green-light"
                >
                  Read Article
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-brand-green font-semibold text-lg hover:text-brand-green-light transition-colors duration-200"
          >
            View All Insights
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
