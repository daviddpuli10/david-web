import { FileText, FileSpreadsheet } from "lucide-react";

export function ProyectosContent() {
  return (
    <div id="investment-ideas">
      {/* Hero Section */}
      <section className="bg-brand-navy text-brand-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-serif font-bold mb-6">Investment Ideas</h1>
          <p className="text-xl text-brand-off-white max-w-3xl font-sans">
            In-depth equity analysis and financial models from Arcanix Fund research
          </p>
        </div>
      </section>

      {/* Featured Research Section */}
      <section className="py-20 bg-brand-off-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* ISP Equity Research Report Card */}
            <div className="bg-brand-white rounded-xl p-8 hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-brand-green">
              <div className="flex items-start justify-between mb-4">
                <div className="bg-brand-green/10 p-4 rounded-lg">
                  <FileText className="h-8 w-8 text-brand-green" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-700">
                  EQUITY RESEARCH
                </span>
              </div>
              <h3 className="text-2xl font-serif font-bold text-brand-navy mb-3">
                ISP Equity Research Report — European Banking Sector
              </h3>
              <p className="text-brand-text-secondary mb-6 leading-relaxed font-sans">
                Fundamental analysis of European listed banks: DCF, DDM, and multiples valuation. Published as part of Arcanix Fund research.
              </p>
              <a
                href="/ISP_Equity_Research.pdf"
                download
                className="button-primary w-full block text-center"
              >
                Download PDF
              </a>
            </div>

            {/* Banking Financial Model Card */}
            <div className="bg-brand-white rounded-xl p-8 hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-brand-green">
              <div className="flex items-start justify-between mb-4">
                <div className="bg-brand-green/10 p-4 rounded-lg">
                  <FileSpreadsheet className="h-8 w-8 text-brand-green" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">
                  FINANCIAL MODEL
                </span>
              </div>
              <h3 className="text-2xl font-serif font-bold text-brand-navy mb-3">
                Banking Financial Model — DCF & Multiples
              </h3>
              <p className="text-brand-text-secondary mb-6 leading-relaxed font-sans">
                Full three-statement model with DCF and trading comps for a European bank. Built in Excel.
              </p>
              <a
                href="/Banking_Model.xlsx"
                download
                className="button-primary w-full block text-center"
              >
                Download Model
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
