import { createFileRoute, Link } from "@tanstack/react-router";
import { useTRPC } from "~/trpc/react";
import { useQuery } from "@tanstack/react-query";
import { PageLayout } from "~/components/PageLayout";
import { TrendingUp, TrendingDown, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/portfolio/previous/")({
  component: PreviousPositionsPage,
});

function PreviousPositionsPage() {
  const trpc = useTRPC();

  const positionsQuery = useQuery(trpc.listPortfolioPositions.queryOptions({ filter: "closed" }));

  const positions = positionsQuery.data || [];

  // Calculate current prices and metrics (mock data for demo)
  const positionsWithMetrics = positions.map((pos) => {
    const currentPrice = pos.avg_buy_price * 1.1; // Mock 10% gain
    const totalValue = pos.quantity * currentPrice;
    const returnPct = ((currentPrice - pos.avg_buy_price) / pos.avg_buy_price) * 100;

    return {
      ...pos,
      currentPrice,
      totalValue,
      returnPct,
    };
  });

  return (
    <PageLayout>
      <div className="bg-gradient-to-br from-brand-white-pure to-brand-white-off py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-brand-blue-neon hover:text-brand-blue-dark font-semibold mb-4"
            >
              <ArrowLeft className="h-4 w-4" />
              Volver a la Cartera Actual
            </Link>
            <h1 className="text-4xl font-bold text-brand-black mb-2">Posiciones Anteriores</h1>
            <p className="text-xl text-gray-600">
              Historial de inversiones cerradas y su rendimiento
            </p>
          </div>

          {/* Positions List */}
          <div className="bg-brand-white-pure rounded-xl shadow-lg overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-brand-black">Posiciones Cerradas</h2>
              <p className="text-gray-600 mt-1">
                {positions.length} {positions.length === 1 ? "posición" : "posiciones"} en el historial
              </p>
            </div>

            {positionsQuery.isLoading ? (
              <div className="p-8 text-center">
                <p className="text-gray-600">Cargando posiciones...</p>
              </div>
            ) : positions.length === 0 ? (
              <div className="p-8 text-center">
                <p className="text-gray-600 mb-4">No hay posiciones cerradas en el historial</p>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-2 text-brand-blue-neon hover:text-brand-blue-dark font-semibold"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Ver Cartera Actual
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Ticker
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Nombre
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Cantidad
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Precio Entrada
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Precio Salida
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Retorno
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Valor Final
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        {/* Actions column removed */}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {positionsWithMetrics.map((position) => (
                      <tr key={position.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <span className="text-sm font-bold text-gray-600">
                            {position.ticker}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-gray-900">{position.name}</span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <span className="text-sm text-gray-900">
                            {position.quantity.toLocaleString("es-ES", { maximumFractionDigits: 2 })}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <span className="text-sm text-gray-900">
                            €{position.avg_buy_price.toLocaleString("es-ES", { minimumFractionDigits: 2 })}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <span className="text-sm text-gray-900">
                            €{position.currentPrice.toLocaleString("es-ES", { minimumFractionDigits: 2 })}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <span
                            className={`inline-flex items-center gap-1 text-sm font-semibold ${
                              position.returnPct >= 0 ? "text-green-600" : "text-red-600"
                            }`}
                          >
                            {position.returnPct >= 0 ? (
                              <TrendingUp className="h-4 w-4" />
                            ) : (
                              <TrendingDown className="h-4 w-4" />
                            )}
                            {position.returnPct.toFixed(2)}%
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <span className="text-sm font-semibold text-gray-900">
                            €{position.totalValue.toLocaleString("es-ES", { maximumFractionDigits: 0 })}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          {/* Action removed */}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
