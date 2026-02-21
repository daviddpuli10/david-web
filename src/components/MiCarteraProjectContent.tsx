import { InvestmentDistribution } from "~/components/InvestmentDistribution";

// Target allocation percentages (must match InvestmentDistribution.tsx)
const TARGET_ALLOCATION = {
  "Renta Variable": 0.65,
  "Renta Fija": 0.15,
  "Crypto": 0.10,
  "Liquidez": 0.10,
};

// Hardcoded portfolio positions
const PORTFOLIO_POSITIONS = [
  // RENTA VARIABLE
  {
    ticker: "AAPL",
    name: "Apple Inc.",
    category: "Renta Variable",
    country: "USA",
    quantity: 150,
    avg_buy_price: 145.50,
  },
  {
    ticker: "MSFT",
    name: "Microsoft Corporation",
    category: "Renta Variable",
    country: "USA",
    quantity: 100,
    avg_buy_price: 320.00,
  },
  {
    ticker: "GOOGL",
    name: "Alphabet Inc.",
    category: "Renta Variable",
    country: "USA",
    quantity: 75,
    avg_buy_price: 125.00,
  },
  // RENTA FIJA
  {
    ticker: "DE0001102440",
    name: "Bund Alemán 10Y",
    category: "Renta Fija",
    country: "Alemania",
    quantity: 80,
    avg_buy_price: 95.50,
  },
  {
    ticker: "US594918BW52",
    name: "Microsoft Corp Bond 2.4% 2026",
    category: "Renta Fija",
    country: "USA",
    quantity: 85,
    avg_buy_price: 96.80,
  },
  // CRYPTO
  {
    ticker: "BTC-USD",
    name: "Bitcoin",
    category: "Crypto",
    country: "Global",
    quantity: 0.25,
    avg_buy_price: 28000.00,
  },
  {
    ticker: "ETH-USD",
    name: "Ethereum",
    category: "Crypto",
    country: "Global",
    quantity: 2.5,
    avg_buy_price: 1850.00,
  },
];

export function MiCarteraProjectContent() {
  // Calculate current prices and metrics (mock data for demo)
  const positionsWithMetrics = PORTFOLIO_POSITIONS.map((pos) => {
    const currentPrice = pos.avg_buy_price * 1.1; // Mock 10% gain
    const totalValue = pos.quantity * currentPrice;

    return {
      ...pos,
      currentPrice,
      totalValue,
    };
  });

  // Calculate total invested value (sum of all positions)
  const totalInvestedValue = positionsWithMetrics.reduce((sum, pos) => sum + pos.totalValue, 0);

  // Since invested positions represent 90% of portfolio (100% - 10% Liquidez)
  // Calculate total portfolio value including cash
  const totalPortfolioValue = totalInvestedValue / 0.9;

  // Calculate target values for each category
  const targetValues = {
    "Renta Variable": totalPortfolioValue * TARGET_ALLOCATION["Renta Variable"],
    "Renta Fija": totalPortfolioValue * TARGET_ALLOCATION["Renta Fija"],
    "Crypto": totalPortfolioValue * TARGET_ALLOCATION["Crypto"],
    "Liquidez": totalPortfolioValue * TARGET_ALLOCATION["Liquidez"],
  };

  // Group positions by category and calculate current totals
  interface CategoryGroup {
    category: string;
    positions: Array<{
      ticker: string;
      name: string;
      country: string;
      totalValue: number;
      percentageOfTotal: number;
    }>;
    categoryTotal: number;
    categoryPercentage: number;
  }

  const categoryMap = new Map<string, CategoryGroup>();

  positionsWithMetrics.forEach((pos) => {
    const category = pos.category || "Renta Variable";
    
    if (!categoryMap.has(category)) {
      categoryMap.set(category, {
        category,
        positions: [],
        categoryTotal: 0,
        categoryPercentage: 0,
      });
    }

    const group = categoryMap.get(category)!;
    group.categoryTotal += pos.totalValue;
  });

  // Calculate scaling factors for each category to match target allocation
  const scalingFactors = new Map<string, number>();
  categoryMap.forEach((group, category) => {
    const targetValue = targetValues[category as keyof typeof targetValues] || 0;
    const scalingFactor = group.categoryTotal > 0 ? targetValue / group.categoryTotal : 1;
    scalingFactors.set(category, scalingFactor);
  });

  // Apply scaling factors to positions
  positionsWithMetrics.forEach((pos) => {
    const category = pos.category || "Renta Variable";
    const scalingFactor = scalingFactors.get(category) || 1;
    
    const group = categoryMap.get(category)!;
    const adjustedValue = pos.totalValue * scalingFactor;
    
    group.positions.push({
      ticker: pos.ticker,
      name: pos.name,
      country: pos.country || "N/A",
      totalValue: adjustedValue,
      percentageOfTotal: (adjustedValue / totalPortfolioValue) * 100,
    });
  });

  // Update category totals and percentages with adjusted values
  categoryMap.forEach((group, category) => {
    group.categoryTotal = targetValues[category as keyof typeof targetValues] || 0;
    group.categoryPercentage = TARGET_ALLOCATION[category as keyof typeof TARGET_ALLOCATION] * 100 || 0;
  });

  // Add Liquidez as a separate category
  categoryMap.set("Liquidez", {
    category: "Liquidez",
    positions: [{
      ticker: "CASH",
      name: "Efectivo y equivalentes",
      country: "EUR",
      totalValue: targetValues["Liquidez"],
      percentageOfTotal: TARGET_ALLOCATION["Liquidez"] * 100,
    }],
    categoryTotal: targetValues["Liquidez"],
    categoryPercentage: TARGET_ALLOCATION["Liquidez"] * 100,
  });

  // Convert to array and sort by category order
  const groupedPositions = Array.from(categoryMap.values()).sort((a, b) => {
    const order = ["Renta Variable", "Renta Fija", "Crypto", "Liquidez"];
    return order.indexOf(a.category) - order.indexOf(b.category);
  });

  return (
    <>
      {/* Investment Distribution Section */}
      <section className="py-12 bg-brand-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-brand-navy mb-4">Distribución de mis activos</h2>
            <p className="text-xl text-brand-text-secondary max-w-3xl mx-auto">
              Como distribuyo mis activos con un horizonte temporal amplio
            </p>
          </div>
          
          <InvestmentDistribution />
        </div>
      </section>

      {/* Financial Portfolio Table */}
      <section className="py-12 bg-brand-off-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-lg shadow-sm border border-gray-200">
            <table className="w-full">
              {/* Table Header */}
              <thead className="bg-brand-navy">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-bold text-brand-white uppercase tracking-wider">
                    Activo
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-brand-white uppercase tracking-wider">
                    País
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-brand-white uppercase tracking-wider">
                    Categoría
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-brand-white uppercase tracking-wider">
                    TICKER/ISIN
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-bold text-brand-white uppercase tracking-wider">
                    %
                  </th>
                </tr>
              </thead>
              <tbody>
                {groupedPositions.map((group, groupIndex) => (
                  <>
                    {/* Category Data Rows */}
                    {group.positions.map((position, posIndex) => (
                      <tr
                        key={position.ticker}
                        className={posIndex % 2 === 0 ? "bg-brand-white" : "bg-brand-off-white"}
                      >
                        {/* Asset name - First column, bold */}
                        <td className="px-6 py-4">
                          <span className="text-sm font-bold text-brand-navy">
                            {position.name}
                          </span>
                        </td>
                        {/* Country - Second column */}
                        <td className="px-6 py-4">
                          <span className="text-sm text-brand-text-secondary">
                            {position.country}
                          </span>
                        </td>
                        {/* Category - Third column, NOT bold */}
                        <td className="px-6 py-4">
                          <span className="text-sm text-brand-navy">
                            {group.category}
                          </span>
                        </td>
                        {/* Ticker/ISIN - Fourth column */}
                        <td className="px-6 py-4">
                          <span className="text-sm font-mono text-brand-charcoal">
                            {position.ticker}
                          </span>
                        </td>
                        {/* Percentage - Fifth column */}
                        <td className="px-6 py-4 text-right">
                          <span className="text-sm font-bold text-brand-navy">
                            {position.percentageOfTotal.toFixed(1)}%
                          </span>
                        </td>
                      </tr>
                    ))}
                    
                    {/* Category Subtotal Row */}
                    <tr className="bg-brand-green/10 border-t border-b border-gray-300">
                      <td className="px-6 py-4" colSpan={4}>
                        <span className="text-sm font-bold text-brand-navy">
                          Total {group.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="text-sm font-bold text-brand-navy">
                          {group.categoryPercentage.toFixed(1)}%
                        </span>
                      </td>
                    </tr>
                  </>
                ))}

                {/* Grand Total Row */}
                <tr className="bg-gray-100 border-t-2 border-gray-400">
                  <td className="px-6 py-4" colSpan={4}>
                    <span className="text-base font-bold text-brand-navy">
                      Total Cartera
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-base font-bold text-brand-navy">
                      100.0%
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
