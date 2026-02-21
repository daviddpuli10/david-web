import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Home, TrendingUp } from "lucide-react";

const mortgageSchema = z.object({
  loanAmount: z.number().positive("El monto del préstamo debe ser positivo"),
  downPayment: z.number().min(0, "El pago inicial no puede ser negativo"),
  interestRate: z.number().positive("La tasa de interés debe ser positiva").max(30, "La tasa debe ser menor a 30%"),
  loanTerm: z.number().positive("El plazo debe ser positivo").max(50, "El plazo debe ser menor a 50 años"),
});

type MortgageFormData = z.infer<typeof mortgageSchema>;

interface MortgageResult {
  monthlyPayment: number;
  totalPayment: number;
  totalInterest: number;
  principalAmount: number;
  loanToValue: number;
}

export function MortgageCalculator() {
  const [result, setResult] = useState<MortgageResult | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<MortgageFormData>({
    resolver: zodResolver(mortgageSchema),
    defaultValues: {
      loanAmount: 200000,
      downPayment: 40000,
      interestRate: 3.5,
      loanTerm: 30,
    },
  });

  const loanAmount = watch("loanAmount");
  const downPayment = watch("downPayment");

  const onSubmit = (data: MortgageFormData) => {
    const principal = data.loanAmount - data.downPayment;
    const monthlyRate = data.interestRate / 100 / 12;
    const numberOfPayments = data.loanTerm * 12;

    // Monthly payment formula: M = P * [r(1+r)^n] / [(1+r)^n - 1]
    const monthlyPayment =
      principal *
      (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

    const totalPayment = monthlyPayment * numberOfPayments;
    const totalInterest = totalPayment - principal;
    const loanToValue = (principal / data.loanAmount) * 100;

    setResult({
      monthlyPayment,
      totalPayment,
      totalInterest,
      principalAmount: principal,
      loanToValue,
    });
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Calculator Form */}
        <div className="bg-brand-white-pure rounded-xl shadow-lg p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-brand-blue-neon/10 p-3 rounded-lg">
              <Home className="h-6 w-6 text-brand-blue-neon" />
            </div>
            <h2 className="text-2xl font-bold text-brand-black">Parámetros</h2>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label htmlFor="loanAmount" className="block text-sm font-semibold text-brand-black mb-2">
                Precio de la Propiedad (€)
              </label>
              <input
                id="loanAmount"
                type="number"
                step="1000"
                {...register("loanAmount", { valueAsNumber: true })}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.loanAmount && (
                <p className="mt-2 text-sm text-red-600">{errors.loanAmount.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="downPayment" className="block text-sm font-semibold text-brand-black mb-2">
                Pago Inicial (€)
              </label>
              <input
                id="downPayment"
                type="number"
                step="1000"
                {...register("downPayment", { valueAsNumber: true })}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.downPayment && (
                <p className="mt-2 text-sm text-red-600">{errors.downPayment.message}</p>
              )}
              {loanAmount && downPayment && (
                <p className="mt-1 text-xs text-gray-500">
                  Pago inicial: {((downPayment / loanAmount) * 100).toFixed(1)}% del precio
                </p>
              )}
            </div>

            <div>
              <label htmlFor="interestRate" className="block text-sm font-semibold text-brand-black mb-2">
                Tasa de Interés Anual (%)
              </label>
              <input
                id="interestRate"
                type="number"
                step="0.01"
                {...register("interestRate", { valueAsNumber: true })}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.interestRate && (
                <p className="mt-2 text-sm text-red-600">{errors.interestRate.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="loanTerm" className="block text-sm font-semibold text-brand-black mb-2">
                Plazo del Préstamo (años)
              </label>
              <input
                id="loanTerm"
                type="number"
                step="1"
                {...register("loanTerm", { valueAsNumber: true })}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.loanTerm && (
                <p className="mt-2 text-sm text-red-600">{errors.loanTerm.message}</p>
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
                  <p className="text-brand-white-off text-sm mb-1">Pago Mensual</p>
                  <p className="text-4xl font-bold">
                    €{result.monthlyPayment.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-brand-white-off text-sm mb-1">Interés Total</p>
                    <p className="text-2xl font-bold text-red-300">
                      €{result.totalInterest.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  </div>
                  <div>
                    <p className="text-brand-white-off text-sm mb-1">LTV Ratio</p>
                    <p className="text-2xl font-bold text-yellow-300">
                      {result.loanToValue.toFixed(1)}%
                    </p>
                  </div>
                </div>

                <div className="border-t border-brand-white-off/20 pt-4">
                  <p className="text-brand-white-off text-sm mb-2">Desglose</p>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Principal del Préstamo:</span>
                      <span className="font-semibold">
                        €{result.principalAmount.toLocaleString("es-ES", { maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Interés Pagado:</span>
                      <span className="font-semibold text-red-300">
                        €{result.totalInterest.toLocaleString("es-ES", { maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-brand-white-off/20">
                      <span className="font-semibold">Costo Total:</span>
                      <span className="font-bold">
                        €{result.totalPayment.toLocaleString("es-ES", { maximumFractionDigits: 2 })}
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
            <h3 className="font-bold text-brand-black mb-3">Fórmula del Pago Mensual</h3>
            <div className="bg-brand-white-pure p-4 rounded-lg font-mono text-sm mb-4">
              M = P × [r(1+r)^n] / [(1+r)^n - 1]
            </div>
            <ul className="space-y-2 text-sm text-gray-700">
              <li><span className="font-semibold">M</span> = Pago mensual</li>
              <li><span className="font-semibold">P</span> = Principal del préstamo</li>
              <li><span className="font-semibold">r</span> = Tasa de interés mensual</li>
              <li><span className="font-semibold">n</span> = Número total de pagos</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
