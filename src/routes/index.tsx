import { createFileRoute, Link } from "@tanstack/react-router";
import { PageLayout } from "~/components/PageLayout";
import { Download, FileText, Building2, TrendingUp } from "lucide-react";
import { useUIStore } from "~/stores/uiStore";
import { ExpertiseSection } from "~/components/ExpertiseSection";
import { FeaturedWork } from "~/components/FeaturedWork";
import { EquityResearch } from "~/components/EquityResearch";
import { FinancialTools } from "~/components/FinancialTools";
import { InsightsSection } from "~/components/InsightsSection";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const { sectionVisibility } = useUIStore();

  return (
    <PageLayout>
      {/* Hero Section - New Dark Design */}
      {sectionVisibility.hero && (
        <section className="bg-brand-navy py-20 lg:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left Column - Text Content */}
              <div className="space-y-6">
                {/* Small Label Above Name */}
                <p className="text-sm font-sans font-medium tracking-wider uppercase text-gray-400">
                  Equity Research Analyst · Madrid, Spain
                </p>

                {/* Name - Large Display Type */}
                <div>
                  <h1 className="text-5xl lg:text-6xl xl:text-7xl font-serif font-bold text-white leading-tight">
                    David Pulido Romojaro
                  </h1>
                  <p className="text-2xl lg:text-3xl font-serif font-medium text-gray-300 mt-2">
                    CFA Level 1 Candidate
                  </p>
                </div>

                {/* Tagline */}
                <p className="text-xl lg:text-2xl font-sans font-medium text-brand-green-light">
                  Turning financial statements into investment theses.
                </p>

                {/* Short Bio */}
                <p className="text-base lg:text-lg font-sans text-gray-300 leading-relaxed max-w-xl">
                  ADE Student at UAM · Equity Analyst at Arcanix Fund · Audit Intern at PwC Financial Services. Focused on fundamental analysis, L/S equity, and financial modeling.
                </p>

                {/* Stats Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                  {/* Stat 1: Equity Report */}
                  <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="h-5 w-5 text-brand-green-light" />
                      <span className="text-2xl font-bold text-white">1</span>
                    </div>
                    <p className="text-xs font-sans font-medium text-gray-400 uppercase tracking-wide">
                      Deep Dive Analysis
                    </p>
                  </div>

                  {/* Stat 2: AuM */}
                  <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10">
                    <div className="flex items-center gap-2 mb-2">
                      <Building2 className="h-5 w-5 text-brand-green-light" />
                      <span className="text-2xl font-bold text-white">€2M</span>
                    </div>
                    <p className="text-xs font-sans font-medium text-gray-400 uppercase tracking-wide">
                      Fund Coverage · Arcanix
                    </p>
                  </div>

                  {/* Stat 3: Return */}
                  <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="h-5 w-5 text-brand-green-light" />
                      <span className="text-2xl font-bold text-white">+31%</span>
                    </div>
                    <p className="text-xs font-sans font-medium text-gray-400 uppercase tracking-wide">
                      Investment League · 2024
                    </p>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-4 pt-4">
                  <Link
                    to="/proyectos"
                    className="inline-flex items-center gap-2 bg-brand-green text-white px-6 py-3 rounded-lg font-semibold font-sans transition-all duration-200 shadow-sm hover:shadow-md hover:bg-brand-green-light hover:scale-105"
                  >
                    View Research
                  </Link>
                  <a
                    href="/CV - David Pulido.pdf"
                    download="David-Pulido-CV.pdf"
                    className="inline-flex items-center gap-2 bg-transparent text-white border-2 border-white/30 px-6 py-3 rounded-lg font-semibold font-sans transition-all duration-200 hover:bg-white/10 hover:border-white/50"
                  >
                    <Download className="h-5 w-5" />
                    Download CV
                  </a>
                </div>
              </div>

              {/* Right Column - Profile Image */}
              <div className="flex justify-center lg:justify-end">
                <div className="relative">
                  {/* Subtle glow effect */}
                  <div className="absolute inset-0 bg-brand-green-light rounded-full blur-3xl opacity-20"></div>

                  {/* Profile Image */}
                  <img
                    src="/david image.jpeg"
                    alt="David Pulido Romojaro - Equity Research Analyst"
                    className="relative rounded-full w-64 h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96 object-cover shadow-2xl border-4 border-white/10 ring-2 ring-brand-green-light/30"
                    onError={(e) => {
                      // Fallback to placeholder with initials if image fails to load
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const placeholder = target.nextElementSibling as HTMLElement;
                      if (placeholder) {
                        placeholder.style.display = 'flex';
                      }
                    }}
                  />

                  {/* Placeholder with initials (hidden by default, shown on error) */}
                  <div
                    className="hidden relative rounded-full w-64 h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96 bg-gradient-to-br from-brand-green to-brand-green-light shadow-2xl border-4 border-white/10 ring-2 ring-brand-green-light/30 items-center justify-center"
                  >
                    <span className="text-6xl lg:text-7xl xl:text-8xl font-serif font-bold text-white">
                      DP
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Expertise Section - What I Do */}
      <ExpertiseSection />

      {/* Featured Work Section */}
      {sectionVisibility.featuredWork && <FeaturedWork />}

      {/* Equity Research Section */}
      {sectionVisibility.equityResearch && <EquityResearch />}

      {/* Financial Tools Section */}
      {sectionVisibility.financialTools && <FinancialTools />}

      {/* Insights Section */}
      {sectionVisibility.insights && <InsightsSection />}
    </PageLayout>
  );
}
