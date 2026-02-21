import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTRPC } from "~/trpc/react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Save, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";
import { useEffect } from "react";

export const Route = createFileRoute("/admin/portfolio/$positionId")({
  component: EditPositionPage,
});

const positionSchema = z.object({
  ticker: z.string().min(1, "Ticker is required"),
  name: z.string().min(1, "Name is required"),
  category: z.enum(["Renta Variable", "Renta Fija", "Crypto"], {
    required_error: "Category is required",
  }),
  country: z.string().min(1, "Country is required"),
  quantity: z.number().positive("Quantity must be positive"),
  avg_buy_price: z.number().positive("Average buy price must be positive"),
  take_profit: z.number().positive("Take profit must be positive").optional().or(z.literal(0)),
  stop_loss: z.number().positive("Stop loss must be positive").optional().or(z.literal(0)),
  explanation: z.string(),
  is_closed: z.boolean(),
});

type PositionFormData = z.infer<typeof positionSchema>;

function EditPositionPage() {
  const { positionId } = Route.useParams();
  const navigate = useNavigate();
  const trpc = useTRPC();

  // Fetch position by ID - we need to get all positions and find the one with matching ID
  const positionsQuery = useQuery(trpc.listPortfolioPositions.queryOptions());
  const position = positionsQuery.data?.find((p) => p.id === parseInt(positionId));

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<PositionFormData>({
    resolver: zodResolver(positionSchema),
  });

  useEffect(() => {
    if (position) {
      reset({
        ticker: position.ticker,
        name: position.name,
        category: position.category as "Renta Variable" | "Renta Fija" | "Crypto",
        country: position.country,
        quantity: position.quantity,
        avg_buy_price: position.avg_buy_price,
        take_profit: position.take_profit ?? 0,
        stop_loss: position.stop_loss ?? 0,
        explanation: position.explanation,
        is_closed: position.is_closed,
      });
    }
  }, [position, reset]);

  const updateMutation = useMutation(
    trpc.updatePortfolioPosition.mutationOptions({
      onSuccess: () => {
        toast.success("Position updated successfully!");
        void navigate({ to: "/admin/portfolio" });
      },
      onError: (error) => {
        toast.error(`Failed to update: ${error.message}`);
      },
    })
  );

  const onSubmit = (data: PositionFormData) => {
    if (!position) return;

    updateMutation.mutate({
      id: position.id,
      ticker: data.ticker,
      name: data.name,
      category: data.category,
      country: data.country,
      quantity: data.quantity,
      avg_buy_price: data.avg_buy_price,
      take_profit: data.take_profit && data.take_profit > 0 ? data.take_profit : undefined,
      stop_loss: data.stop_loss && data.stop_loss > 0 ? data.stop_loss : undefined,
      explanation: data.explanation,
      is_closed: data.is_closed,
    });
  };

  if (positionsQuery.isLoading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  if (!position) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">Position not found</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <button
          onClick={() => navigate({ to: "/admin/portfolio" })}
          className="flex items-center gap-2 text-gray-600 hover:text-brand-blue-neon mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </button>
        <h1 className="text-3xl font-bold text-brand-black mb-2">Edit Position</h1>
        <p className="text-gray-600">Update portfolio position details</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-brand-white-pure rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-brand-black mb-4">Position Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="ticker" className="block text-sm font-semibold text-brand-black mb-2">
                Ticker Symbol *
              </label>
              <input
                id="ticker"
                type="text"
                {...register("ticker")}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors uppercase"
                disabled
              />
              {errors.ticker && (
                <p className="mt-2 text-sm text-red-600">{errors.ticker.message}</p>
              )}
              <p className="mt-1 text-xs text-gray-500">Ticker cannot be changed</p>
            </div>

            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-brand-black mb-2">
                Asset Name *
              </label>
              <input
                id="name"
                type="text"
                {...register("name")}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.name && (
                <p className="mt-2 text-sm text-red-600">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="category" className="block text-sm font-semibold text-brand-black mb-2">
                Category *
              </label>
              <select
                id="category"
                {...register("category")}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              >
                <option value="Renta Variable">Renta Variable</option>
                <option value="Renta Fija">Renta Fija</option>
                <option value="Crypto">Crypto</option>
              </select>
              {errors.category && (
                <p className="mt-2 text-sm text-red-600">{errors.category.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="country" className="block text-sm font-semibold text-brand-black mb-2">
                Country *
              </label>
              <input
                id="country"
                type="text"
                {...register("country")}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.country && (
                <p className="mt-2 text-sm text-red-600">{errors.country.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="quantity" className="block text-sm font-semibold text-brand-black mb-2">
                Quantity *
              </label>
              <input
                id="quantity"
                type="number"
                step="0.01"
                {...register("quantity", { valueAsNumber: true })}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.quantity && (
                <p className="mt-2 text-sm text-red-600">{errors.quantity.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="avg_buy_price" className="block text-sm font-semibold text-brand-black mb-2">
                Average Buy Price (€) *
              </label>
              <input
                id="avg_buy_price"
                type="number"
                step="0.01"
                {...register("avg_buy_price", { valueAsNumber: true })}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.avg_buy_price && (
                <p className="mt-2 text-sm text-red-600">{errors.avg_buy_price.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="take_profit" className="block text-sm font-semibold text-brand-black mb-2">
                Take Profit (€)
              </label>
              <input
                id="take_profit"
                type="number"
                step="0.01"
                {...register("take_profit", { valueAsNumber: true })}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.take_profit && (
                <p className="mt-2 text-sm text-red-600">{errors.take_profit.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="stop_loss" className="block text-sm font-semibold text-brand-black mb-2">
                Stop Loss (€)
              </label>
              <input
                id="stop_loss"
                type="number"
                step="0.01"
                {...register("stop_loss", { valueAsNumber: true })}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.stop_loss && (
                <p className="mt-2 text-sm text-red-600">{errors.stop_loss.message}</p>
              )}
            </div>
          </div>
        </div>

        <div className="bg-brand-white-pure rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-brand-black mb-4">Position Status</h2>
          <div className="flex items-center gap-3">
            <input
              id="is_closed"
              type="checkbox"
              {...register("is_closed")}
              className="w-5 h-5 rounded border-gray-300 text-brand-blue-neon focus:ring-brand-blue-neon"
            />
            <label htmlFor="is_closed" className="text-sm font-semibold text-brand-black">
              Mark as Closed/Previous Position
            </label>
          </div>
          <p className="mt-2 text-sm text-gray-600">
            Closed positions will appear in the "Previous Positions" section and won't be included in portfolio calculations.
          </p>
        </div>

        <div className="bg-brand-white-pure rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-brand-black mb-4">Investment Thesis</h2>
          <div>
            <label htmlFor="explanation" className="block text-sm font-semibold text-brand-black mb-2">
              Explanation & Analysis
            </label>
            <textarea
              id="explanation"
              rows={10}
              {...register("explanation")}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors resize-none font-mono text-sm"
            />
            {errors.explanation && (
              <p className="mt-2 text-sm text-red-600">{errors.explanation.message}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="submit"
            disabled={updateMutation.isPending}
            className="flex items-center gap-2 bg-brand-blue-neon text-brand-white-pure px-6 py-3 rounded-lg font-semibold hover:bg-brand-blue-dark transition-colors disabled:bg-gray-400"
          >
            {updateMutation.isPending ? (
              <>Updating...</>
            ) : (
              <>
                <Save className="h-5 w-5" />
                Update Position
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => navigate({ to: "/admin/portfolio" })}
            className="px-6 py-3 rounded-lg border-2 border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
