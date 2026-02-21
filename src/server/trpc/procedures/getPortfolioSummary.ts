import { baseProcedure } from "~/server/trpc/main";
import { db } from "~/server/db";

export const getPortfolioSummary = baseProcedure.query(async () => {
  const positions = await db.portfolioPosition.findMany({
    where: { is_closed: false },
    orderBy: { createdAt: "desc" },
  });

  if (positions.length === 0) {
    return {
      totalValue: 0,
      totalReturn: 0,
      topHoldings: [],
    };
  }

  // Mock current prices (in real app, fetch from API)
  // For demo purposes, assume 10% gain on all positions
  const positionsWithValues = positions.map((pos) => {
    const currentPrice = pos.avg_buy_price * 1.1; // Mock 10% gain
    const currentValue = pos.quantity * currentPrice;
    const costBasis = pos.quantity * pos.avg_buy_price;
    const returnPct = ((currentPrice - pos.avg_buy_price) / pos.avg_buy_price) * 100;

    return {
      ...pos,
      currentPrice,
      currentValue,
      costBasis,
      returnPct,
    };
  });

  const totalValue = positionsWithValues.reduce((sum, pos) => sum + pos.currentValue, 0);
  const totalCost = positionsWithValues.reduce((sum, pos) => sum + pos.costBasis, 0);
  const totalReturn = ((totalValue - totalCost) / totalCost) * 100;

  const topHoldings = positionsWithValues
    .sort((a, b) => b.currentValue - a.currentValue)
    .slice(0, 3)
    .map((pos) => ({
      ticker: pos.ticker,
      name: pos.name,
      value: pos.currentValue,
      returnPct: pos.returnPct,
    }));

  return {
    totalValue,
    totalReturn,
    topHoldings,
  };
});
