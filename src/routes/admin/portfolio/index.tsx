import { createFileRoute, Link } from "@tanstack/react-router";
import { useTRPC } from "~/trpc/react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Edit, Trash2, TrendingUp, TrendingDown } from "lucide-react";
import toast from "react-hot-toast";

export const Route = createFileRoute("/admin/portfolio/")({
  component: AdminPortfolioListPage,
});

function AdminPortfolioListPage() {
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  const positionsQuery = useQuery(trpc.listPortfolioPositions.queryOptions({ filter: "all" }));
  const positions = positionsQuery.data || [];

  const deleteMutation = useMutation(
    trpc.deletePortfolioPosition.mutationOptions({
      onSuccess: () => {
        toast.success("Position deleted successfully");
        void queryClient.invalidateQueries({ queryKey: trpc.listPortfolioPositions.queryKey() });
      },
      onError: (error) => {
        toast.error(`Failed to delete: ${error.message}`);
      },
    })
  );

  const handleDelete = (id: number, ticker: string) => {
    if (confirm(`Are you sure you want to delete position "${ticker}"?`)) {
      deleteMutation.mutate({ id });
    }
  };

  // Calculate metrics for display
  const positionsWithMetrics = positions.map((pos) => {
    const currentPrice = pos.avg_buy_price * 1.1; // Mock 10% gain
    const returnPct = ((currentPrice - pos.avg_buy_price) / pos.avg_buy_price) * 100;
    return { ...pos, currentPrice, returnPct };
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-brand-black mb-2">Portfolio Positions</h1>
          <p className="text-gray-600">Manage your investment positions</p>
        </div>
        <Link
          to="/admin/portfolio/new"
          className="bg-brand-blue-neon text-brand-white-pure px-6 py-3 rounded-lg font-semibold hover:bg-brand-blue-dark transition-colors flex items-center gap-2"
        >
          <Plus className="h-5 w-5" />
          New Position
        </Link>
      </div>

      {positionsQuery.isLoading ? (
        <div className="bg-brand-white-pure rounded-xl shadow-lg p-8 text-center">
          <p className="text-gray-600">Loading...</p>
        </div>
      ) : positions.length === 0 ? (
        <div className="bg-brand-white-pure rounded-xl shadow-lg p-8 text-center">
          <p className="text-gray-600 mb-4">No portfolio positions yet</p>
          <Link
            to="/admin/portfolio/new"
            className="inline-flex items-center gap-2 bg-brand-blue-neon text-brand-white-pure px-6 py-3 rounded-lg font-semibold hover:bg-brand-blue-dark transition-colors"
          >
            <Plus className="h-5 w-5" />
            Create Your First Position
          </Link>
        </div>
      ) : (
        <div className="bg-brand-white-pure rounded-xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Ticker
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Quantity
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Avg Price
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Return
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {positionsWithMetrics.map((position) => (
                  <tr key={position.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <span className="text-sm font-bold text-brand-blue-neon">
                        {position.ticker}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-900">{position.name}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          position.is_closed
                            ? "bg-gray-100 text-gray-800"
                            : "bg-green-100 text-green-800"
                        }`}
                      >
                        {position.is_closed ? "Closed" : "Active"}
                      </span>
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
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to="/admin/portfolio/$positionId"
                          params={{ positionId: position.id.toString() }}
                          className="p-2 text-brand-blue-neon hover:bg-brand-blue-neon/10 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit className="h-4 w-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(position.id, position.ticker)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                          disabled={deleteMutation.isPending}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
