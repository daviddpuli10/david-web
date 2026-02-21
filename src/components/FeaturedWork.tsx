import { Download, ExternalLink, Building2, Calendar, Code, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";

type FeaturedWorkCardProps = {
  badge: {
    text: string;
    color: "green" | "amber" | "grey";
  };
  visual: {
    type: "text-overlay" | "terminal" | "chart";
    title?: string;
  };
  title: string;
  description: string;
  metadata: {
    icon: React.ComponentType<{ className?: string }>;
    text: string;
  }[];
  cta: {
    text: string;
    href?: string;
    to?: string;
    disabled?: boolean;
    download?: boolean;
  };
  featured?: boolean;
};

const featuredWorkCards: FeaturedWorkCardProps[] = [
  {
    badge: { text: "EQUITY RESEARCH", color: "green" },
    visual: { type: "text-overlay", title: "ISP — European Banking Sector" },
    title: "ISP Equity Research Report — European Banking Sector",
    description: "Fundamental deep dive into European listed banks. Valuation via DCF, DDM, and trading multiples. Published through Arcanix Fund research division.",
    metadata: [
      { icon: Building2, text: "Arcanix Fund" },
      { icon: Calendar, text: "2025" },
      { icon: Building2, text: "Financial Services" },
    ],
    cta: {
      text: "Download Report",
      href: "/CV - David Pulido.pdf",
      download: true,
    },
    featured: true,
  },
  {
    badge: { text: "FINANCIAL TOOL", color: "amber" },
    visual: { type: "terminal" },
    title: "DCF Valuation Model — Interactive",
    description: "5-year DCF model with real-time WACC × Terminal Growth Rate sensitivity matrix. Adjust assumptions and see implied price per share instantly.",
    metadata: [
      { icon: Code, text: "React" },
      { icon: Building2, text: "Financial Modeling" },
      { icon: Building2, text: "Valuation" },
    ],
    cta: {
      text: "Try the Tool",
      to: "/herramientas",
    },
  },
  {
    badge: { text: "COMING SOON", color: "grey" },
    visual: { type: "chart" },
    title: "Why European Banks Trade Below Book — and Whether That's Justified",
    description: "A look at the structural discount applied to EU financials: regulatory drag, NIM compression, and what needs to change for re-rating. Article coming soon.",
    metadata: [
      { icon: Building2, text: "Banking Sector" },
      { icon: Calendar, text: "Q1 2025" },
      { icon: Building2, text: "Market Insights" },
    ],
    cta: {
      text: "Coming Soon",
      disabled: true,
    },
  },
];

function FeaturedWorkCard({ badge, visual, title, description, metadata, cta, featured }: FeaturedWorkCardProps) {
  const badgeColors = {
    green: "bg-brand-green/10 text-brand-green border-brand-green/20",
    amber: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    grey: "bg-gray-200 text-gray-500 border-gray-300",
  };

  return (
    <div className="group relative bg-white rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
      {/* Featured Badge */}
      {featured && (
        <div className="absolute top-4 right-4 z-10 bg-brand-green text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide flex items-center gap-1 shadow-lg">
          <Sparkles className="h-3 w-3" />
          New
        </div>
      )}

      {/* Dark Visual Area - 40% height */}
      <div className="bg-brand-navy h-48 relative flex items-center justify-center overflow-hidden">
        {visual.type === "text-overlay" && (
          <div className="text-center px-6">
            <h3 className="text-2xl lg:text-3xl font-serif font-bold text-white leading-tight">
              {visual.title}
            </h3>
          </div>
        )}
        
        {visual.type === "terminal" && (
          <div className="w-full h-full bg-gradient-to-br from-gray-900 to-brand-navy p-6 font-mono text-xs text-green-400">
            <div className="space-y-2">
              <div>WACC: <span className="text-white">8.5%</span></div>
              <div>Terminal Growth: <span className="text-white">2.0%</span></div>
              <div className="pt-2 border-t border-green-400/30">
                <div className="grid grid-cols-3 gap-2 text-[10px]">
                  <div className="text-gray-400">7.5%</div>
                  <div className="text-gray-400">8.5%</div>
                  <div className="text-gray-400">9.5%</div>
                  <div className="text-white">€45.2</div>
                  <div className="text-green-400 font-bold">€42.1</div>
                  <div className="text-white">€39.3</div>
                </div>
              </div>
              <div className="pt-2 text-green-400">
                → Implied Price: <span className="text-white font-bold">€42.10</span>
              </div>
            </div>
          </div>
        )}
        
        {visual.type === "chart" && (
          <div className="w-full h-full bg-gradient-to-br from-gray-800 to-brand-navy p-6 flex items-center justify-center">
            <div className="w-full h-32 flex items-end justify-around gap-1">
              {[65, 45, 70, 55, 80, 60, 75, 50, 85].map((height, i) => (
                <div
                  key={i}
                  className="bg-gradient-to-t from-brand-green-light to-brand-green opacity-50 rounded-t"
                  style={{ height: `${height}%`, width: '10%' }}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* White Content Area */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Tag Badge */}
        <div className="mb-4">
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${badgeColors[badge.color]}`}>
            {badge.text}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl lg:text-2xl font-serif font-bold text-brand-navy mb-3 leading-tight">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm font-sans text-brand-text-secondary leading-relaxed mb-4 flex-grow">
          {description}
        </p>

        {/* Metadata Row */}
        <div className="flex flex-wrap items-center gap-3 mb-4 pb-4 border-b border-gray-200">
          {metadata.map((item, index) => (
            <div key={index} className="flex items-center gap-1.5 text-xs text-gray-500">
              <item.icon className="h-3.5 w-3.5" />
              <span>{item.text}</span>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-auto">
          {cta.to ? (
            <Link
              to={cta.to}
              className="w-full inline-flex items-center justify-center gap-2 bg-brand-green text-white px-6 py-3 rounded-lg font-semibold font-sans transition-all duration-200 shadow-sm hover:shadow-md hover:bg-brand-green-light"
            >
              {cta.text}
              <ExternalLink className="h-4 w-4" />
            </Link>
          ) : cta.href ? (
            <a
              href={cta.href}
              download={cta.download}
              className="w-full inline-flex items-center justify-center gap-2 bg-brand-green text-white px-6 py-3 rounded-lg font-semibold font-sans transition-all duration-200 shadow-sm hover:shadow-md hover:bg-brand-green-light"
            >
              {cta.text}
              <Download className="h-4 w-4" />
            </a>
          ) : (
            <button
              disabled={cta.disabled}
              className="w-full inline-flex items-center justify-center gap-2 bg-gray-300 text-gray-500 px-6 py-3 rounded-lg font-semibold font-sans cursor-not-allowed"
            >
              {cta.text}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function FeaturedWork() {
  return (
    <section className="bg-brand-off-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-sans font-medium tracking-wider uppercase text-brand-green mb-3">
            Selected Work
          </p>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-brand-navy mb-4">
            Featured Work
          </h2>
          <p className="text-lg lg:text-xl font-sans text-brand-text-secondary max-w-3xl mx-auto">
            A mix of research, tools, and analysis — the best starting point to understand how I think.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {featuredWorkCards.map((card, index) => (
            <FeaturedWorkCard key={index} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
}
