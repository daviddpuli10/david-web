import { BarChart3, Terminal, FileText, Building2, Globe, Target } from "lucide-react";
import { Link } from "@tanstack/react-router";

type ExpertiseCardProps = {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  skills: string;
  linkText: string;
  linkTo: string;
};

const expertiseCards: ExpertiseCardProps[] = [
  {
    icon: BarChart3,
    title: "Equity Valuation",
    skills: "DCF Modeling · DDM · Trading Comps · Sum-of-the-Parts · EV/EBITDA",
    linkText: "See Research →",
    linkTo: "/proyectos",
  },
  {
    icon: Terminal,
    title: "Quantitative Analysis",
    skills: "Python · Backtesting · Factor Models · Statistical Analysis · Risk Metrics",
    linkText: "See Tools →",
    linkTo: "/herramientas",
  },
  {
    icon: FileText,
    title: "Fundamental Research",
    skills: "Industry Analysis · Competitor Mapping · Management Quality · Thesis Building · Catalysts",
    linkText: "See Reports →",
    linkTo: "/proyectos",
  },
  {
    icon: Building2,
    title: "Financial Statement Analysis",
    skills: "3-Statement Models · Capital Ratios · Credit Analysis · Regulatory Metrics · PwC FS Practice",
    linkText: "See Experience →",
    linkTo: "/cv",
  },
  {
    icon: Globe,
    title: "Macro & Markets",
    skills: "Rate Cycles · Sector Rotation · Credit Spreads · Cross-Asset Views · Earnings Drivers",
    linkText: "Read Insights →",
    linkTo: "/blog",
  },
  {
    icon: Target,
    title: "Investment Process",
    skills: "Idea Generation · Position Sizing · Risk/Reward · Conviction Framework · Howard Marks-influenced",
    linkText: "About Me →",
    linkTo: "/contactar",
  },
];

function ExpertiseCard({ icon: Icon, title, skills, linkText, linkTo }: ExpertiseCardProps) {
  return (
    <div className="group relative bg-gray-50 rounded-lg p-6 border-t-4 border-brand-green transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      {/* Icon */}
      <div className="mb-4">
        <Icon className="h-10 w-10 text-brand-green" />
      </div>

      {/* Title */}
      <h3 className="text-xl font-serif font-bold text-brand-navy mb-3">
        {title}
      </h3>

      {/* Skills List */}
      <p className="text-sm font-sans text-brand-text-secondary leading-relaxed mb-4 min-h-[4rem]">
        {skills}
      </p>

      {/* Link */}
      <Link
        to={linkTo}
        className="inline-flex items-center text-sm font-sans font-semibold text-brand-green hover:text-brand-green-light transition-colors duration-200"
      >
        {linkText}
      </Link>
    </div>
  );
}

export function ExpertiseSection() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-sans font-medium tracking-wider uppercase text-brand-green mb-3">
            Capabilities
          </p>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-brand-navy mb-4">
            What I Do
          </h2>
          <p className="text-lg lg:text-xl font-sans text-brand-text-secondary max-w-3xl mx-auto">
            Combining fundamental research with quantitative tools to find and size investment opportunities.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {expertiseCards.map((card, index) => (
            <ExpertiseCard key={index} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
}
