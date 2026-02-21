import { ExternalLink, Github, ArrowRight, Clock } from "lucide-react";
import { Link } from "@tanstack/react-router";

type ToolStatus = "available" | "coming-soon" | "in-development";

type ToolCardProps = {
  title: string;
  tag: string;
  status: ToolStatus;
  description: string;
  href?: string;
};

const toolCards: ToolCardProps[] = [
  {
    title: "Compound Interest Calculator",
    tag: "AVAILABLE",
    status: "available",
    description: "Visualize the growth of capital over time with configurable compounding periods and contribution schedules.",
    href: "/herramientas/compound-interest",
  },
  {
    title: "Investment Return Calculator",
    tag: "AVAILABLE",
    status: "available",
    description: "Calculate CAGR, real return adjusted for inflation, and commission drag on any investment.",
    href: "/herramientas/investment-return",
  },
  {
    title: "WACC & Cost of Capital",
    tag: "COMING SOON",
    status: "coming-soon",
    description: "Step-by-step WACC calculator with CAPM, capital structure inputs, and sensitivity to leverage. Under construction.",
  },
  {
    title: "Comparable Companies Analysis",
    tag: "COMING SOON",
    status: "coming-soon",
    description: "Interactive peer comparison tool — input tickers and see EV/EBITDA, P/E, P/B, and EV/Sales side by side.",
  },
  {
    title: "EU Banking Dashboard",
    tag: "COMING SOON",
    status: "coming-soon",
    description: "Live dashboard comparing capital ratios, NIM, ROE, and P/B across major European banks. Linked to ISP research coverage.",
  },
  {
    title: "Factor Exposure Analyzer",
    tag: "IN DEVELOPMENT",
    status: "in-development",
    description: "Fama-French 5-factor decomposition for individual stocks or portfolios. Built on the 5-Factor Asset Pricing research framework.",
  },
];

function ToolCard({ title, tag, status, description, href }: ToolCardProps) {
  const tagColors = {
    available: "bg-green-100 text-green-700 border-green-200",
    "coming-soon": "bg-gray-200 text-gray-600 border-gray-300",
    "in-development": "bg-amber-100 text-amber-700 border-amber-200",
  };

  const isAvailable = status === "available";

  return (
    <div className="group relative bg-white rounded-lg p-6 border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
      {/* Tag Badge - Top Right */}
      <div className="absolute top-4 right-4">
        <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${tagColors[status]}`}>
          {tag}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-xl font-serif font-bold text-brand-navy mb-3 pr-20 leading-tight">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm font-sans text-brand-text-secondary leading-relaxed mb-6 flex-grow">
        {description}
      </p>

      {/* Button */}
      <div className="mt-auto">
        {isAvailable && href ? (
          <Link
            to={href}
            className="w-full inline-flex items-center justify-center gap-2 bg-brand-green text-white px-5 py-2.5 rounded-lg font-semibold font-sans text-sm transition-all duration-200 shadow-sm hover:shadow-md hover:bg-brand-green-light"
          >
            Open
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : status === "coming-soon" ? (
          <button
            disabled
            className="w-full inline-flex items-center justify-center gap-2 bg-gray-200 text-gray-500 px-5 py-2.5 rounded-lg font-semibold font-sans text-sm cursor-not-allowed"
          >
            Coming Soon
          </button>
        ) : (
          <button
            disabled
            className="w-full inline-flex items-center justify-center gap-2 bg-amber-100 text-amber-700 px-5 py-2.5 rounded-lg font-semibold font-sans text-sm cursor-not-allowed"
          >
            In Development
          </button>
        )}
      </div>
    </div>
  );
}

export function FinancialTools() {
  return (
    <section className="bg-brand-off-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-sans font-medium tracking-wider uppercase text-brand-green mb-3">
            Quantitative
          </p>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-brand-navy mb-4">
            Financial Tools
          </h2>
          <p className="text-lg lg:text-xl font-sans text-brand-text-secondary max-w-3xl mx-auto">
            Interactive models and analytics — try them directly in your browser.
          </p>
        </div>

        {/* Featured Tool - DCF Model */}
        <div className="mb-12">
          <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Left Side - Content */}
              <div className="p-8 lg:p-10 flex flex-col justify-between">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                    VALUATION
                  </span>
                  <span className="text-gray-300">·</span>
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                    REACT
                  </span>
                  <span className="text-gray-300">·</span>
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                    INTERACTIVE
                  </span>
                </div>

                {/* Title */}
                <div className="mb-4">
                  <h3 className="text-3xl lg:text-4xl font-serif font-bold text-brand-navy mb-4 leading-tight">
                    DCF Valuation Model
                  </h3>
                  
                  {/* Description */}
                  <p className="text-base lg:text-lg font-sans text-brand-text-secondary leading-relaxed">
                    A fully interactive 5-year discounted cash flow model. Input your assumptions — revenue growth, margins, WACC, terminal growth rate — and get an implied equity value and price per share. Includes a WACC × TGR sensitivity table.
                  </p>
                </div>

                {/* Buttons */}
                <div className="flex flex-wrap gap-4 mt-6">
                  <Link
                    to="/tools/dcf"
                    className="inline-flex items-center gap-2 bg-brand-green text-white px-6 py-3 rounded-lg font-semibold font-sans transition-all duration-200 shadow-sm hover:shadow-md hover:bg-brand-green-light"
                  >
                    Open Tool
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-transparent text-brand-navy border-2 border-gray-300 px-6 py-3 rounded-lg font-semibold font-sans transition-all duration-200 hover:bg-gray-50 hover:border-gray-400"
                  >
                    <Github className="h-5 w-5" />
                    View Code
                  </a>
                </div>
              </div>

              {/* Right Side - Visual Mockup */}
              <div className="bg-brand-navy p-8 lg:p-10 flex items-center justify-center">
                <div className="w-full h-full min-h-[300px] bg-gradient-to-br from-gray-900 to-brand-navy rounded-lg p-6 font-mono text-sm">
                  {/* Terminal-style DCF UI mockup */}
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="border-b border-green-400/30 pb-3">
                      <div className="text-green-400 text-xs mb-2">DCF VALUATION MODEL</div>
                      <div className="text-white font-bold text-lg">Company XYZ</div>
                    </div>

                    {/* Inputs */}
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Revenue Growth (Y1-5):</span>
                        <span className="text-white">12.5%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">EBITDA Margin:</span>
                        <span className="text-white">28.0%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">WACC:</span>
                        <span className="text-white">8.5%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Terminal Growth:</span>
                        <span className="text-white">2.0%</span>
                      </div>
                    </div>

                    {/* Sensitivity Table */}
                    <div className="border-t border-green-400/30 pt-3">
                      <div className="text-green-400 text-xs mb-2">SENSITIVITY (WACC × TGR)</div>
                      <div className="grid grid-cols-4 gap-1 text-[10px]">
                        <div className="text-gray-500"></div>
                        <div className="text-gray-400 text-center">1.5%</div>
                        <div className="text-gray-400 text-center">2.0%</div>
                        <div className="text-gray-400 text-center">2.5%</div>
                        
                        <div className="text-gray-400">7.5%</div>
                        <div className="text-white text-center bg-white/5 rounded py-1">€48.2</div>
                        <div className="text-white text-center bg-white/5 rounded py-1">€45.2</div>
                        <div className="text-white text-center bg-white/5 rounded py-1">€42.5</div>
                        
                        <div className="text-gray-400">8.5%</div>
                        <div className="text-white text-center bg-white/5 rounded py-1">€44.8</div>
                        <div className="text-green-400 font-bold text-center bg-green-400/10 rounded py-1">€42.1</div>
                        <div className="text-white text-center bg-white/5 rounded py-1">€39.7</div>
                        
                        <div className="text-gray-400">9.5%</div>
                        <div className="text-white text-center bg-white/5 rounded py-1">€41.9</div>
                        <div className="text-white text-center bg-white/5 rounded py-1">€39.3</div>
                        <div className="text-white text-center bg-white/5 rounded py-1">€37.1</div>
                      </div>
                    </div>

                    {/* Result */}
                    <div className="border-t border-green-400/30 pt-3">
                      <div className="flex justify-between items-center">
                        <span className="text-green-400 text-xs">IMPLIED PRICE PER SHARE:</span>
                        <span className="text-white font-bold text-xl">€42.10</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tool Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {toolCards.map((card, index) => (
            <ToolCard key={index} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
}
