import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { LineChart, TrendingUp } from "lucide-react";

const investmentSchema = z.object({
  initialInvestment: z.number().positive("La inversión inicial debe ser positiva"),
  monthlyContribution: z.number().min(0, "La contribución mensual no puede ser negativa"),
  years: z.number().positive("El período debe ser positivo").max(100, "El período debe ser menor a 100 años"),
  expectedReturn: z.number().min(-50, "El retorno debe ser mayor a -50%").max(100, "El retorno debe ser menor a 100%"),
  inflationRate: z.number().min(0, "La inflación no puede ser negativa").max(50, "La inflación debe ser menor a 50%"),
  fees: z.number().min(0, "Las comisiones no pueden ser negativas").max(10, "Las comisiones deben ser menores a 10%"),
});

type InvestmentFormData = z.infer<typeof investmentSchema>;

interface InvestmentResult {
  finalValue: number;
  totalReturn: number;
  annualizedReturn: number;
  realReturn: number;
  totalInvested: number;
  netProfit: number;
  totalFees: number;
  inflationAdjustedValue: number;
}

export function InvestmentReturnCalculator() {
  const [result, setResult] = useState<InvestmentResult | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<InvestmentFormData>({
    resolver: zodResolver(investmentSchema),
    defaultValues: {
      initialInvestment: 10000,
      monthlyContribution: 200,
      years: 10,
      expectedReturn: 8,
      inflationRate: 2.5,
      fees: 0.5,
    },
  });

  const onSubmit = (data: InvestmentFormData) => {
    const months = data.years * 12;
    const netReturnRate = (data.expectedReturn - data.fees) / 100;
    const monthlyRate = netReturnRate / 12;
    const inflationMonthlyRate = data.inflationRate / 100 / 12;

    // Future value of initial investment
    const futureValueInitial = 
      data.initialInvestment * Math.pow(1 + monthlyRate, months);

    // Future value of monthly contributions
    const futureValueContributions =
      data.monthlyContribution > 0
        ? data.monthlyContribution *
          ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate)
        : 0;

    const finalValue = futureValueInitial + futureValueContributions;
    const totalInvested = data.initialInvestment + (data.monthlyContribution * months);
    const netProfit = finalValue - totalInvested;
    const totalReturn = (netProfit / totalInvested) * 100;

    // Annualized return (CAGR)
    const annualizedReturn = (Math.pow(finalValue / totalInvested, 1 / data.years) - 1) * 100;

    // Real return (inflation-adjusted)
    const inflationAdjustedValue = 
      finalValue / Math.pow(1 + data.inflationRate / 100, data.years);
    const realReturn = (Math.pow(inflationAdjustedValue / totalInvested, 1 / data.years) - 1) * 100;

    // Estimate total fees paid
    const grossFinalValue = 
      data.initialInvestment * Math.pow(1 + data.expectedReturn / 100 / 12, months) +
      (data.monthlyContribution > 0
        ? data.monthlyContribution *
          ((Math.pow(1 + data.expectedReturn / 100 / 12, months) - 1) / (data.expectedReturn / 100 / 12))
        : 0);
    const totalFees = grossFinalValue - finalValue;

    setResult({
      finalValue,
      totalReturn,
      annualizedReturn,
      realReturn,
      totalInvested,
      netProfit,
      totalFees,
      inflationAdjustedValue,
    });
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Calculator Form */}
        <div className="bg-brand-white-pure rounded-xl shadow-lg p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-brand-blue-neon/10 p-3 rounded-lg">
              <LineChart className="h-6 w-6 text-brand-blue-neon" />
            </div>
            <h2 className="text-2xl font-bold text-brand-black">Parámetros</h2>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label htmlFor="initialInvestment" className="block text-sm font-semibold text-brand-black mb-2">
                Inversión Inicial (€)
              </label>
              <input
                id="initialInvestment"
                type="number"
                step="100"
                {...register("initialInvestment", { valueAsNumber: true })}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.initialInvestment && (
                <p className="mt-2 text-sm text-red-600">{errors.initialInvestment.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="monthlyContribution" className="block text-sm font-semibold text-brand-black mb-2">
                Contribución Mensual (€)
              </label>
              <input
                id="monthlyContribution"
                type="number"
                step="50"
                {...register("monthlyContribution", { valueAsNumber: true })}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.monthlyContribution && (
                <p className="mt-2 text-sm text-red-600">{errors.monthlyContribution.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="years" className="block text-sm font-semibold text-brand-black mb-2">
                Período de Inversión (años)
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
              <label htmlFor="expectedReturn" className="block text-sm font-semibold text-brand-black mb-2">
                Retorno Anual Esperado (%)
              </label>
              <input
                id="expectedReturn"
                type="number"
                step="0.1"
                {...register("expectedReturn", { valueAsNumber: true })}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.expectedReturn && (
                <p className="mt-2 text-sm text-red-600">{errors.expectedReturn.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="inflationRate" className="block text-sm font-semibold text-brand-black mb-2">
                Tasa de Inflación Anual (%)
              </label>
              <input
                id="inflationRate"
                type="number"
                step="0.1"
                {...register("inflationRate", { valueAsNumber: true })}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.inflationRate && (
                <p className="mt-2 text-sm text-red-600">{errors.inflationRate.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="fees" className="block text-sm font-semibold text-brand-black mb-2">
                Comisiones Anuales (%)
              </label>
              <input
                id="fees"
                type="number"
                step="0.1"
                {...register("fees", { valueAsNumber: true })}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.fees && (
                <p className="mt-2 text-sm text-red-600">{errors.fees.message}</p>
              )}
              <p className="mt-1 text-xs text-gray-500">
                Incluye comisiones de gestión, custodia, etc.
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
                  <p className="text-brand-white-off text-sm mb-1">Valor Final</p>
                  <p className="text-4xl font-bold">
                    €{result.finalValue.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-brand-white-off text-sm mb-1">Retorno Total</p>
                    <p className={`text-2xl font-bold ${result.totalReturn >= 0 ? 'text-green-300' : 'text-red-300'}`}>
                      {result.totalReturn >= 0 ? '+' : ''}{result.totalReturn.toFixed(2)}%
                    </p>
                  </div>
                  <div>
                    <p className="text-brand-white-off text-sm mb-1">CAGR</p>
                    <p className={`text-2xl font-bold ${result.annualizedReturn >= 0 ? 'text-green-300' : 'text-red-300'}`}>
                      {result.annualizedReturn >= 0 ? '+' : ''}{result.annualizedReturn.toFixed(2)}%
                    </p>
                  </div>
                </div>

                <div className="bg-brand-white-pure/10 rounded-lg p-4">
                  <p className="text-brand-white-off text-sm mb-1">Retorno Real (ajustado por inflación)</p>
                  <p className={`text-xl font-bold ${result.realReturn >= 0 ? 'text-green-300' : 'text-red-300'}`}>
                    {result.realReturn >= 0 ? '+' : ''}{result.realReturn.toFixed(2)}%
                  </p>
                  <p className="text-sm text-brand-white-off mt-1">
                    Valor ajustado: €{result.inflationAdjustedValue.toLocaleString("es-ES", { maximumFractionDigits: 2 })}
                  </p>
                </div>

                <div className="border-t border-brand-white-off/20 pt-4">
                  <p className="text-brand-white-off text-sm mb-2">Desglose</p>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Total Invertido:</span>
                      <span className="font-semibold">
                        €{result.totalInvested.toLocaleString("es-ES", { maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Ganancia Neta:</span>
                      <span className={`font-semibold ${result.netProfit >= 0 ? 'text-green-300' : 'text-red-300'}`}>
                        €{result.netProfit.toLocaleString("es-ES", { maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Comisiones Pagadas:</span>
                      <span className="font-semibold text-red-300">
                        -€{result.totalFees.toLocaleString("es-ES", { maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-brand-white-off/20">
                      <span className="font-semibold">Valor Final:</span>
                      <span className="font-bold">
                        €{result.finalValue.toLocaleString("es-ES", { maximumFractionDigits: 2 })}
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
            <h3 className="font-bold text-brand-black mb-3">CAGR (Tasa de Crecimiento Anual Compuesta)</h3>
            <div className="bg-brand-white-pure p-4 rounded-lg font-mono text-sm mb-4">
              CAGR = (Valor Final / Valor Inicial)^(1/años) - 1
            </div>
            <p className="text-sm text-gray-700 mb-4">
              El CAGR representa la tasa de retorno anual constante que habría sido necesaria 
              para que tu inversión creciera de su valor inicial a su valor final.
            </p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li><span className="font-semibold">Retorno Nominal:</span> Sin ajustar por inflación</li>
              <li><span className="font-semibold">Retorno Real:</span> Ajustado por inflación</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
