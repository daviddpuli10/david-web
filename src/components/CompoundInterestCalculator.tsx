import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Calculator, TrendingUp } from "lucide-react";

const calculatorSchema = z.object({
  principal: z.number().positive("El capital inicial debe ser positivo"),
  rate: z.number().positive("La tasa de interés debe ser positiva").max(100, "La tasa debe ser menor a 100%"),
  years: z.number().positive("El período debe ser positivo").max(100, "El período debe ser menor a 100 años"),
  frequency: z.enum(["annually", "semiannually", "quarterly", "monthly", "daily"]),
  additionalContribution: z.number().min(0, "Las contribuciones adicionales deben ser positivas o cero").optional(),
});

type CalculatorFormData = z.infer<typeof calculatorSchema>;

interface CalculationResult {
  finalAmount: number;
  totalInterest: number;
  totalContributions: number;
  effectiveRate: number;
}

export function CompoundInterestCalculator() {
  const [result, setResult] = useState<CalculationResult | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CalculatorFormData>({
    resolver: zodResolver(calculatorSchema),
    defaultValues: {
      principal: 10000,
      rate: 5,
      years: 10,
      frequency: "annually",
      additionalContribution: 0,
    },
  });

  const getCompoundingPeriods = (frequency: string): number => {
    switch (frequency) {
      case "annually":
        return 1;
      case "semiannually":
        return 2;
      case "quarterly":
        return 4;
      case "monthly":
        return 12;
      case "daily":
        return 365;
      default:
        return 1;
    }
  };

  const onSubmit = (data: CalculatorFormData) => {
    const P = data.principal;
    const r = data.rate / 100;
    const n = getCompoundingPeriods(data.frequency);
    const t = data.years;
    const PMT = data.additionalContribution || 0;

    // Compound interest formula: A = P(1 + r/n)^(nt)
    const compoundAmount = P * Math.pow(1 + r / n, n * t);

    // Future value of series (if additional contributions)
    let contributionsAmount = 0;
    if (PMT > 0) {
      contributionsAmount =
        PMT * ((Math.pow(1 + r / n, n * t) - 1) / (r / n));
    }

    const finalAmount = compoundAmount + contributionsAmount;
    const totalContributions = P + PMT * n * t;
    const totalInterest = finalAmount - totalContributions;
    const effectiveRate = (Math.pow(finalAmount / P, 1 / t) - 1) * 100;

    setResult({
      finalAmount,
      totalInterest,
      totalContributions,
      effectiveRate,
    });
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Calculator Form */}
        <div className="bg-brand-white-pure rounded-xl shadow-lg p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-brand-blue-neon/10 p-3 rounded-lg">
              <Calculator className="h-6 w-6 text-brand-blue-neon" />
            </div>
            <h2 className="text-2xl font-bold text-brand-black">Parámetros</h2>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label htmlFor="principal" className="block text-sm font-semibold text-brand-black mb-2">
                Capital Inicial (€)
              </label>
              <input
                id="principal"
                type="number"
                step="0.01"
                {...register("principal", { valueAsNumber: true })}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.principal && (
                <p className="mt-2 text-sm text-red-600">{errors.principal.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="rate" className="block text-sm font-semibold text-brand-black mb-2">
                Tasa de Interés Anual (%)
              </label>
              <input
                id="rate"
                type="number"
                step="0.01"
                {...register("rate", { valueAsNumber: true })}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.rate && (
                <p className="mt-2 text-sm text-red-600">{errors.rate.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="years" className="block text-sm font-semibold text-brand-black mb-2">
                Período (años)
              </label>
              <input
                id="years"
                type="number"
                step="1"
                {...register("years", { valueAsNumber: true })}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.years && (
                <p className="mt-2 text-sm text-red-600">{errors.years.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="frequency" className="block text-sm font-semibold text-brand-black mb-2">
                Frecuencia de Capitalización
              </label>
              <select
                id="frequency"
                {...register("frequency")}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              >
                <option value="annually">Anual</option>
                <option value="semiannually">Semestral</option>
                <option value="quarterly">Trimestral</option>
                <option value="monthly">Mensual</option>
                <option value="daily">Diaria</option>
              </select>
              {errors.frequency && (
                <p className="mt-2 text-sm text-red-600">{errors.frequency.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="additionalContribution" className="block text-sm font-semibold text-brand-black mb-2">
                Contribución Adicional por Período (€)
              </label>
              <input
                id="additionalContribution"
                type="number"
                step="0.01"
                {...register("additionalContribution", { valueAsNumber: true })}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.additionalContribution && (
                <p className="mt-2 text-sm text-red-600">{errors.additionalContribution.message}</p>
              )}
              <p className="mt-1 text-xs text-gray-500">
                Cantidad que se añade al capital en cada período de capitalización
              </p>
            </div>

            <button
              type="submit"
              className="w-full bg-brand-blue-neon text-brand-white-pure px-6 py-3 rounded-lg font-semibold hover:bg-brand-blue-dark transition-colors"
            >
              Calcular
            </button>
          </form>
        </div>

        {/* Results */}
        <div>
          <div className="bg-gradient-to-br from-brand-blue-dark to-brand-blue-neon text-brand-white-pure rounded-xl shadow-lg p-8 mb-6">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="h-6 w-6" />
              <h2 className="text-2xl font-bold">Resultados</h2>
            </div>

            {result ? (
              <div className="space-y-6">
                <div>
                  <p className="text-brand-white-off text-sm mb-1">Monto Final</p>
                  <p className="text-4xl font-bold">
                    €{result.finalAmount.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-brand-white-off text-sm mb-1">Interés Total</p>
                    <p className="text-2xl font-bold text-green-300">
                      €{result.totalInterest.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  </div>
                  <div>
                    <p className="text-brand-white-off text-sm mb-1">Tasa Efectiva</p>
                    <p className="text-2xl font-bold text-green-300">
                      {result.effectiveRate.toFixed(2)}%
                    </p>
                  </div>
                </div>

                <div className="border-t border-brand-white-off/20 pt-4">
                  <p className="text-brand-white-off text-sm mb-2">Desglose</p>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Contribuciones Totales:</span>
                      <span className="font-semibold">
                        €{result.totalContributions.toLocaleString("es-ES", { maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Interés Ganado:</span>
                      <span className="font-semibold text-green-300">
                        €{result.totalInterest.toLocaleString("es-ES", { maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-brand-white-off/20">
                      <span className="font-semibold">Total:</span>
                      <span className="font-bold">
                        €{result.finalAmount.toLocaleString("es-ES", { maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-brand-white-off">
                  Ingresa los parámetros y haz clic en "Calcular" para ver los resultados
                </p>
              </div>
            )}
          </div>

          {/* Information Card */}
          <div className="bg-brand-white-off rounded-xl p-6">
            <h3 className="font-bold text-brand-black mb-3">Fórmula del Interés Compuesto</h3>
            <div className="bg-brand-white-pure p-4 rounded-lg font-mono text-sm mb-4">
              A = P(1 + r/n)^(nt)
            </div>
            <ul className="space-y-2 text-sm text-gray-700">
              <li><span className="font-semibold">A</span> = Monto final</li>
              <li><span className="font-semibold">P</span> = Capital inicial</li>
              <li><span className="font-semibold">r</span> = Tasa de interés anual (decimal)</li>
              <li><span className="font-semibold">n</span> = Número de veces que se capitaliza por año</li>
              <li><span className="font-semibold">t</span> = Tiempo en años</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
