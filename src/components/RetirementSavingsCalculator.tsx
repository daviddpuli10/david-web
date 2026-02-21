import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Wallet, TrendingUp } from "lucide-react";

const retirementSchema = z.object({
  currentAge: z.number().positive("La edad actual debe ser positiva").max(100, "La edad debe ser menor a 100"),
  retirementAge: z.number().positive("La edad de jubilación debe ser positiva").max(100, "La edad debe ser menor a 100"),
  currentSavings: z.number().min(0, "Los ahorros actuales no pueden ser negativos"),
  monthlyContribution: z.number().min(0, "La contribución mensual no puede ser negativa"),
  expectedReturn: z.number().positive("El retorno esperado debe ser positivo").max(30, "El retorno debe ser menor a 30%"),
  retirementYears: z.number().positive("Los años de jubilación deben ser positivos").max(50, "Los años deben ser menores a 50"),
  desiredMonthlyIncome: z.number().positive("El ingreso mensual deseado debe ser positivo"),
}).refine((data) => data.retirementAge > data.currentAge, {
  message: "La edad de jubilación debe ser mayor que la edad actual",
  path: ["retirementAge"],
});

type RetirementFormData = z.infer<typeof retirementSchema>;

interface RetirementResult {
  totalSavingsAtRetirement: number;
  projectedMonthlyIncome: number;
  yearsOfFunding: number;
  totalContributions: number;
  investmentGains: number;
  shortfall: number;
}

export function RetirementSavingsCalculator() {
  const [result, setResult] = useState<RetirementResult | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RetirementFormData>({
    resolver: zodResolver(retirementSchema),
    defaultValues: {
      currentAge: 30,
      retirementAge: 65,
      currentSavings: 10000,
      monthlyContribution: 500,
      expectedReturn: 7,
      retirementYears: 25,
      desiredMonthlyIncome: 2500,
    },
  });

  const onSubmit = (data: RetirementFormData) => {
    const yearsToRetirement = data.retirementAge - data.currentAge;
    const monthlyRate = data.expectedReturn / 100 / 12;
    const monthsToRetirement = yearsToRetirement * 12;

    // Future value of current savings
    const futureValueOfSavings = 
      data.currentSavings * Math.pow(1 + monthlyRate, monthsToRetirement);

    // Future value of monthly contributions
    const futureValueOfContributions =
      data.monthlyContribution *
      ((Math.pow(1 + monthlyRate, monthsToRetirement) - 1) / monthlyRate);

    const totalSavingsAtRetirement = futureValueOfSavings + futureValueOfContributions;
    const totalContributions = data.currentSavings + (data.monthlyContribution * monthsToRetirement);
    const investmentGains = totalSavingsAtRetirement - totalContributions;

    // Calculate sustainable monthly income (4% rule adjusted for expected return)
    const withdrawalRate = 0.04 / 12; // 4% annual withdrawal rate
    const projectedMonthlyIncome = totalSavingsAtRetirement * withdrawalRate;

    // Calculate years of funding at desired income level
    const monthlyReturnInRetirement = data.expectedReturn / 100 / 12;
    let yearsOfFunding = 0;
    
    if (data.desiredMonthlyIncome <= projectedMonthlyIncome) {
      // Sustainable indefinitely
      yearsOfFunding = data.retirementYears;
    } else {
      // Calculate depletion time
      const monthlyDeficit = data.desiredMonthlyIncome - (totalSavingsAtRetirement * monthlyReturnInRetirement);
      if (monthlyDeficit > 0) {
        const monthsUntilDepletion = totalSavingsAtRetirement / monthlyDeficit;
        yearsOfFunding = Math.min(monthsUntilDepletion / 12, data.retirementYears);
      } else {
        yearsOfFunding = data.retirementYears;
      }
    }

    const shortfall = Math.max(0, data.desiredMonthlyIncome - projectedMonthlyIncome);

    setResult({
      totalSavingsAtRetirement,
      projectedMonthlyIncome,
      yearsOfFunding,
      totalContributions,
      investmentGains,
      shortfall,
    });
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Calculator Form */}
        <div className="bg-brand-white-pure rounded-xl shadow-lg p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-brand-blue-neon/10 p-3 rounded-lg">
              <Wallet className="h-6 w-6 text-brand-blue-neon" />
            </div>
            <h2 className="text-2xl font-bold text-brand-black">Parámetros</h2>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="currentAge" className="block text-sm font-semibold text-brand-black mb-2">
                  Edad Actual
                </label>
                <input
                  id="currentAge"
                  type="number"
                  step="1"
                  {...register("currentAge", { valueAsNumber: true })}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
                />
                {errors.currentAge && (
                  <p className="mt-2 text-sm text-red-600">{errors.currentAge.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="retirementAge" className="block text-sm font-semibold text-brand-black mb-2">
                  Edad de Jubilación
                </label>
                <input
                  id="retirementAge"
                  type="number"
                  step="1"
                  {...register("retirementAge", { valueAsNumber: true })}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
                />
                {errors.retirementAge && (
                  <p className="mt-2 text-sm text-red-600">{errors.retirementAge.message}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="currentSavings" className="block text-sm font-semibold text-brand-black mb-2">
                Ahorros Actuales (€)
              </label>
              <input
                id="currentSavings"
                type="number"
                step="1000"
                {...register("currentSavings", { valueAsNumber: true })}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.currentSavings && (
                <p className="mt-2 text-sm text-red-600">{errors.currentSavings.message}</p>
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
              <label htmlFor="retirementYears" className="block text-sm font-semibold text-brand-black mb-2">
                Años de Jubilación
              </label>
              <input
                id="retirementYears"
                type="number"
                step="1"
                {...register("retirementYears", { valueAsNumber: true })}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.retirementYears && (
                <p className="mt-2 text-sm text-red-600">{errors.retirementYears.message}</p>
              )}
              <p className="mt-1 text-xs text-gray-500">
                Esperanza de vida después de la jubilación
              </p>
            </div>

            <div>
              <label htmlFor="desiredMonthlyIncome" className="block text-sm font-semibold text-brand-black mb-2">
                Ingreso Mensual Deseado (€)
              </label>
              <input
                id="desiredMonthlyIncome"
                type="number"
                step="100"
                {...register("desiredMonthlyIncome", { valueAsNumber: true })}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.desiredMonthlyIncome && (
                <p className="mt-2 text-sm text-red-600">{errors.desiredMonthlyIncome.message}</p>
              )}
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
                  <p className="text-brand-white-off text-sm mb-1">Ahorros al Jubilarte</p>
                  <p className="text-4xl font-bold">
                    €{result.totalSavingsAtRetirement.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-brand-white-off text-sm mb-1">Ingreso Mensual</p>
                    <p className="text-2xl font-bold text-green-300">
                      €{result.projectedMonthlyIncome.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-brand-white-off mt-1">(Regla del 4%)</p>
                  </div>
                  <div>
                    <p className="text-brand-white-off text-sm mb-1">Años de Financiación</p>
                    <p className="text-2xl font-bold text-yellow-300">
                      {result.yearsOfFunding.toFixed(1)}
                    </p>
                  </div>
                </div>

                {result.shortfall > 0 && (
                  <div className="bg-red-500/20 border border-red-300 rounded-lg p-4">
                    <p className="text-sm font-semibold mb-1">Déficit Mensual</p>
                    <p className="text-xl font-bold text-red-300">
                      €{result.shortfall.toLocaleString("es-ES", { maximumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-brand-white-off mt-1">
                      Necesitas ahorrar más para alcanzar tu objetivo
                    </p>
                  </div>
                )}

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
                      <span className="text-sm">Ganancias de Inversión:</span>
                      <span className="font-semibold text-green-300">
                        €{result.investmentGains.toLocaleString("es-ES", { maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-brand-white-off/20">
                      <span className="font-semibold">Total al Jubilarte:</span>
                      <span className="font-bold">
                        €{result.totalSavingsAtRetirement.toLocaleString("es-ES", { maximumFractionDigits: 2 })}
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
            <h3 className="font-bold text-brand-black mb-3">Regla del 4%</h3>
            <p className="text-sm text-gray-700 mb-4">
              La regla del 4% sugiere que puedes retirar el 4% de tus ahorros anualmente 
              durante la jubilación sin quedarte sin dinero durante 30 años.
            </p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li><span className="font-semibold">Conservadora:</span> 3-3.5% tasa de retiro</li>
              <li><span className="font-semibold">Moderada:</span> 4% tasa de retiro</li>
              <li><span className="font-semibold">Agresiva:</span> 4.5-5% tasa de retiro</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
