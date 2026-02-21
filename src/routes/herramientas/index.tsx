import { createFileRoute, Link } from "@tanstack/react-router";
import { PageLayout } from "~/components/PageLayout";
import { Calculator, Home, Wallet, LineChart, TrendingUp } from "lucide-react";

export const Route = createFileRoute("/herramientas/")({
  component: HerramientasPage,
});

function HerramientasPage() {
  const calculators = [
    {
      title: "Compound Growth Calculator",
      description: "Calculate the growth of your investments with compound interest, including periodic contributions.",
      features: ["Configurable compounding", "Additional contributions", "Effective annual rate"],
      icon: Calculator,
      status: "Available",
      href: "/herramientas/compound-interest",
    },
    {
      title: "Mortgage & Debt Calculator",
      description: "Calculate your monthly payment, total interest, and the impact of down payment on your mortgage loan.",
      features: ["Detailed amortization", "LTV analysis", "Scenario comparison"],
      icon: Home,
      status: "Available",
      href: "/herramientas/mortgage",
    },
    {
      title: "Retirement Planning Calculator",
      description: "Plan your retirement by calculating how much you need to save to reach your income goals.",
      features: ["4% rule", "Inflation adjustment", "Income projection"],
      icon: Wallet,
      status: "Available",
      href: "/herramientas/retirement-savings",
    },
    {
      title: "Investment Return Calculator",
      description: "Calculate investment returns considering inflation, fees, and periodic contributions.",
      features: ["Automatic CAGR", "Real adjusted return", "Fee analysis"],
      icon: LineChart,
      status: "Available",
      href: "/herramientas/investment-return",
    },
    {
      title: "DCF Valuation Model",
      description: "Interactive 5-year DCF with sensitivity analysis — WACC × Terminal Growth Rate matrix. Adjust assumptions in real time.",
      features: ["5-year projections", "Sensitivity analysis", "Real-time adjustments"],
      icon: TrendingUp,
      status: "Available",
      href: "/tools/dcf",
    },
  ];

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="bg-brand-navy text-brand-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-serif font-bold mb-6">Research & Tools</h1>
          <p className="text-xl text-brand-off-white max-w-3xl font-sans">
            Financial models, valuation tools, and equity research — built to think through investment decisions.
          </p>
        </div>
      </section>

      {/* Interactive Tools Section */}
      <section className="py-20 bg-brand-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-brand-navy mb-4">Interactive Tools</h2>
            <p className="text-xl text-brand-text-secondary max-w-3xl mx-auto font-sans">
              Quantitative tools for investment analysis, risk management, and valuation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {calculators.map((calc, index) => (
              <div
                key={index}
                className="bg-brand-off-white rounded-xl p-8 hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-brand-green"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="bg-brand-green/10 p-4 rounded-lg">
                    <calc.icon className="h-8 w-8 text-brand-green" />
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      calc.status === "Available"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {calc.status}
                  </span>
                </div>
                <h3 className="text-2xl font-serif font-bold text-brand-navy mb-3">{calc.title}</h3>
                <p className="text-brand-text-secondary mb-4 leading-relaxed font-sans">{calc.description}</p>
                <div className="mb-6">
                  <h4 className="text-sm font-bold text-brand-charcoal mb-2">FEATURES</h4>
                  <ul className="space-y-1">
                    {calc.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-brand-text-secondary font-sans">
                        <span className="text-brand-green">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                {calc.href ? (
                  <Link to={calc.href} className="button-primary w-full block text-center">
                    Open Tool
                  </Link>
                ) : (
                  <button className="button-primary w-full opacity-50 cursor-not-allowed" disabled>
                    Coming Soon
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
