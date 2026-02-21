import { Download, Building2, Calendar, FileText, TrendingUp, Clock } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useState } from "react";

type ResearchCardProps = {
  status: "published" | "coming-soon";
  cover: {
    code: string;
    subtitle: string;
    accentColor?: string;
  };
  title: string;
  badge: string;
  sector: string;
  date: string;
  description: string;
  downloadUrl?: string;
};

const researchCards: ResearchCardProps[] = [
  {
    status: "published",
    cover: {
      code: "ISP",
      subtitle: "European Banking Sector",
      accentColor: "brand-green",
    },
    title: "European Banks — Sector Analysis",
    badge: "RESEARCH COVERAGE",
    sector: "Financial Services",
    date: "2025",
    description: "Deep dive into European listed banks: regulatory capital (CET1, LCR), NIM dynamics, P/B discount analysis, and relative valuation via DCF and multiples.",
    downloadUrl: "/ISP_Equity_Research_Report_David Pulido.pdf",
  },
  {
    status: "coming-soon",
    cover: {
      code: "TECH",
      subtitle: "Software & SaaS",
    },
    title: "Coverage Expansion — Q1 2025",
    badge: "IN PROGRESS",
    sector: "Technology",
    date: "Q1 2025",
    description: "Upcoming coverage on high-growth software companies with focus on unit economics, CAC payback, and Rule of 40 analysis.",
  },
  {
    status: "coming-soon",
    cover: {
      code: "ENR",
      subtitle: "Energy Transition",
    },
    title: "Coverage Expansion — Q1 2025",
    badge: "IN PROGRESS",
    sector: "Energy",
    date: "Q1 2025",
    description: "Renewable energy and utilities coverage focusing on regulatory frameworks, capacity factors, and LCOE competitiveness.",
  },
];

function ResearchCard({ status, cover, title, badge, sector, date, description, downloadUrl }: ResearchCardProps) {
  const isPublished = status === "published";
  
  return (
    <div className={`group relative bg-white rounded-lg overflow-hidden shadow-md transition-all duration-300 flex flex-col h-full ${
      isPublished ? "hover:shadow-2xl hover:-translate-y-1" : "opacity-75"
    }`}>
      {/* Dark Branded Cover */}
      <div className={`relative h-48 flex items-center justify-center overflow-hidden ${
        isPublished ? "bg-brand-navy" : "bg-gray-700"
      }`}>
        {/* Accent Stripe */}
        {isPublished && cover.accentColor && (
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-brand-green" />
        )}
        
        <div className="text-center px-6">
          <h3 className={`text-5xl lg:text-6xl font-serif font-bold leading-tight mb-2 ${
            isPublished ? "text-white" : "text-gray-400"
          }`}>
            {cover.code}
          </h3>
          <p className={`text-sm font-sans font-medium ${
            isPublished ? "text-gray-300" : "text-gray-500"
          }`}>
            {cover.subtitle}
          </p>
        </div>
      </div>

      {/* White Content Area */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Badge */}
        <div className="mb-4">
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
            isPublished 
              ? "bg-brand-navy text-white" 
              : "bg-gray-300 text-gray-600"
          }`}>
            {badge}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl lg:text-2xl font-serif font-bold text-brand-navy mb-3 leading-tight">
          {title}
        </h3>

        {/* Metadata Row */}
        <div className="flex flex-wrap items-center gap-3 mb-4 pb-4 border-b border-gray-200">
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <Building2 className="h-3.5 w-3.5" />
            <span>{sector}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <Calendar className="h-3.5 w-3.5" />
            <span>{date}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm font-sans text-brand-text-secondary leading-relaxed mb-4 flex-grow">
          {description}
        </p>

        {/* CTA Button */}
        <div className="mt-auto">
          {isPublished && downloadUrl ? (
            <a
              href={downloadUrl}
              download="ISP_Equity_Research_Report_David_Pulido.pdf"
              className="w-full inline-flex items-center justify-center gap-2 bg-brand-green text-white px-6 py-3 rounded-lg font-semibold font-sans transition-all duration-200 shadow-sm hover:shadow-md hover:bg-brand-green-light"
            >
              Download PDF
              <Download className="h-4 w-4" />
            </a>
          ) : (
            <div className="w-full inline-flex items-center justify-center gap-2 bg-gray-200 text-gray-500 px-6 py-3 rounded-lg font-semibold font-sans">
              <Clock className="h-4 w-4" />
              In Progress
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function EquityResearch() {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  
  const filters = ["All", "Financial Services", "Technology", "Energy", "Consumer"];
  
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-sm font-sans font-medium tracking-wider uppercase text-brand-green mb-3">
            Coverage
          </p>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-brand-navy mb-4">
            Equity Research
          </h2>
          <p className="text-lg lg:text-xl font-sans text-brand-text-secondary max-w-3xl mx-auto">
            Fundamental analysis from first principles — building a view on valuation, quality, and catalysts.
          </p>
        </div>

        {/* Metrics Bar */}
        <div className="flex flex-wrap justify-center items-center gap-4 mb-8 pb-8 border-b border-gray-200">
          <div className="flex items-center gap-2 px-4 py-2 bg-brand-off-white rounded-full border border-gray-200">
            <FileText className="h-4 w-4 text-brand-green" />
            <span className="text-sm font-semibold text-brand-navy">1 Report Published</span>
          </div>
          <span className="text-gray-300">·</span>
          <div className="flex items-center gap-2 px-4 py-2 bg-brand-off-white rounded-full border border-gray-200">
            <Building2 className="h-4 w-4 text-brand-green" />
            <span className="text-sm font-semibold text-brand-navy">1 Sector Covered: Financial Services</span>
          </div>
          <span className="text-gray-300">·</span>
          <div className="flex items-center gap-2 px-4 py-2 bg-brand-off-white rounded-full border border-gray-200">
            <TrendingUp className="h-4 w-4 text-brand-green" />
            <span className="text-sm font-semibold text-brand-navy">In Progress: 2+ Reports</span>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2.5 rounded-lg font-semibold font-sans text-sm transition-all duration-200 ${
                activeFilter === filter
                  ? "bg-brand-navy text-white shadow-md"
                  : "bg-brand-off-white text-brand-text-secondary hover:bg-gray-200 border border-gray-200"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Research Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {researchCards.map((card, index) => (
            <ResearchCard key={index} {...card} />
          ))}
        </div>

        {/* Download CTA Box */}
        <div className="bg-brand-navy rounded-xl p-8 lg:p-12 text-center shadow-2xl">
          <h3 className="text-3xl lg:text-4xl font-serif font-bold text-white mb-4">
            Download All Research
          </h3>
          <p className="text-lg font-sans text-gray-300 mb-8 max-w-2xl mx-auto">
            Get David's full research pack as a PDF bundle — updated quarterly.
          </p>
          <a
            href="#contactar"
            className="inline-flex items-center gap-2 bg-brand-green text-white px-8 py-4 rounded-lg font-semibold font-sans text-lg transition-all duration-200 shadow-lg hover:shadow-xl hover:bg-brand-green-light hover:scale-105"
          >
            📥 Request Research Pack
          </a>
        </div>
      </div>
    </section>
  );
}
