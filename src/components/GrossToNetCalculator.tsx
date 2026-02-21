import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Wallet, TrendingDown } from "lucide-react";

// Tramos de IRPF 2024 - Parte Estatal
const IRPF_TRAMOS_ESTATAL = [
  { hasta: 12450, tipo: 0.19 },
  { hasta: 20200, tipo: 0.24 },
  { hasta: 35200, tipo: 0.30 },
  { hasta: 60000, tipo: 0.37 },
  { hasta: 300000, tipo: 0.45 },
  { hasta: Infinity, tipo: 0.47 },
];

// Tramos de IRPF 2024 - Parte Autonómica (Comunidad de Madrid)
const IRPF_TRAMOS_MADRID = [
  { hasta: 12960, tipo: 0.085 },
  { hasta: 19500, tipo: 0.107 },
  { hasta: 35500, tipo: 0.128 },
  { hasta: 60000, tipo: 0.174 },
  { hasta: Infinity, tipo: 0.205 },
];

/**
 * Calcula el IRPF aplicando progresividad según los tramos de la Comunidad de Madrid
 * @param baseImponible - Base imponible anual (salario bruto)
 * @returns Tasa efectiva de IRPF en porcentaje
 */
function calculateProgressiveIrpf(baseImponible: number): number {
  let cuotaEstatal = 0;
  let cuotaMadrid = 0;
  let baseRestanteEstatal = baseImponible;
  let baseRestanteMadrid = baseImponible;

  // Calcular cuota estatal
  for (let i = 0; i < IRPF_TRAMOS_ESTATAL.length; i++) {
    const tramo = IRPF_TRAMOS_ESTATAL[i];
    const limiteInferior = i === 0 ? 0 : IRPF_TRAMOS_ESTATAL[i - 1].hasta;
    const baseTramo = Math.min(baseRestanteEstatal, tramo.hasta - limiteInferior);
    
    if (baseTramo <= 0) break;
    
    cuotaEstatal += baseTramo * tramo.tipo;
    baseRestanteEstatal -= baseTramo;
  }

  // Calcular cuota autonómica (Madrid)
  for (let i = 0; i < IRPF_TRAMOS_MADRID.length; i++) {
    const tramo = IRPF_TRAMOS_MADRID[i];
    const limiteInferior = i === 0 ? 0 : IRPF_TRAMOS_MADRID[i - 1].hasta;
    const baseTramo = Math.min(baseRestanteMadrid, tramo.hasta - limiteInferior);
    
    if (baseTramo <= 0) break;
    
    cuotaMadrid += baseTramo * tramo.tipo;
    baseRestanteMadrid -= baseTramo;
  }

  const cuotaTotal = cuotaEstatal + cuotaMadrid;
  const tasaEfectiva = (cuotaTotal / baseImponible) * 100;
  
  return tasaEfectiva;
}

const grossToNetSchema = z.object({
  annualGrossSalary: z.number().positive("El salario bruto debe ser positivo"),
  irpfCalculationMethod: z.enum(["progressive", "manual"], {
    required_error: "Debes seleccionar un método de cálculo",
  }),
  irpfRate: z.number().min(0, "La tasa de IRPF no puede ser negativa").max(50, "La tasa debe ser menor a 50%").optional(),
}).refine((data) => {
  // Si el método es manual, irpfRate debe estar definido
  if (data.irpfCalculationMethod === "manual") {
    return data.irpfRate !== undefined && data.irpfRate !== null;
  }
  return true;
}, {
  message: "Debes especificar la tasa de IRPF cuando usas el método manual",
  path: ["irpfRate"],
});

type GrossToNetFormData = z.infer<typeof grossToNetSchema>;

interface GrossToNetResult {
  annualNetSalary: number;
  monthlyNetSalary: number;
  annualIrpfDeduction: number;
  totalDeductions: number;
  effectiveRate: number;
}

export function GrossToNetCalculator() {
  const [result, setResult] = useState<GrossToNetResult | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<GrossToNetFormData>({
    resolver: zodResolver(grossToNetSchema),
    defaultValues: {
      annualGrossSalary: 30000,
      irpfCalculationMethod: "progressive",
      irpfRate: 15,
    },
  });

  const irpfCalculationMethod = watch("irpfCalculationMethod");

  const onSubmit = (data: GrossToNetFormData) => {
    // La base imponible es el salario bruto (sin deducción de SS)
    const baseImponible = data.annualGrossSalary;
    
    // Calcular IRPF según el método seleccionado
    let irpfRate: number;
    let irpfDeduction: number;
    
    if (data.irpfCalculationMethod === "progressive") {
      // Usar cálculo progresivo de Madrid
      irpfRate = calculateProgressiveIrpf(baseImponible);
      irpfDeduction = baseImponible * (irpfRate / 100);
    } else {
      // Usar tasa manual
      irpfRate = data.irpfRate || 0;
      irpfDeduction = data.annualGrossSalary * (irpfRate / 100);
    }
    
    const totalDeductions = irpfDeduction;
    const annualNetSalary = data.annualGrossSalary - totalDeductions;
    const monthlyNetSalary = annualNetSalary / 12;
    const effectiveRate = (totalDeductions / data.annualGrossSalary) * 100;

    setResult({
      annualNetSalary,
      monthlyNetSalary,
      annualIrpfDeduction: irpfDeduction,
      totalDeductions,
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
              <Wallet className="h-6 w-6 text-brand-blue-neon" />
            </div>
            <h2 className="text-2xl font-bold text-brand-black">Parámetros</h2>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label htmlFor="annualGrossSalary" className="block text-sm font-semibold text-brand-black mb-2">
                Salario Bruto Anual (€)
              </label>
              <input
                id="annualGrossSalary"
                type="number"
                step="100"
                {...register("annualGrossSalary", { valueAsNumber: true })}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.annualGrossSalary && (
                <p className="mt-2 text-sm text-red-600">{errors.annualGrossSalary.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="irpfCalculationMethod" className="block text-sm font-semibold text-brand-black mb-2">
                Método de Cálculo de IRPF
              </label>
              <select
                id="irpfCalculationMethod"
                {...register("irpfCalculationMethod")}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              >
                <option value="progressive">Progresivo (Comunidad de Madrid)</option>
                <option value="manual">Manual (especificar tasa)</option>
              </select>
              {errors.irpfCalculationMethod && (
                <p className="mt-2 text-sm text-red-600">{errors.irpfCalculationMethod.message}</p>
              )}
              <p className="mt-1 text-xs text-gray-500">
                El método progresivo aplica los tramos de IRPF de 2024 de la Comunidad de Madrid
              </p>
            </div>

            {irpfCalculationMethod === "manual" && (
              <div>
                <label htmlFor="irpfRate" className="block text-sm font-semibold text-brand-black mb-2">
                  Tasa de IRPF (%)
                </label>
                <input
                  id="irpfRate"
                  type="number"
                  step="0.1"
                  {...register("irpfRate", { valueAsNumber: true })}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
                />
                {errors.irpfRate && (
                  <p className="mt-2 text-sm text-red-600">{errors.irpfRate.message}</p>
                )}
                <p className="mt-1 text-xs text-gray-500">
                  Porcentaje de retención del Impuesto sobre la Renta
                </p>
              </div>
            )}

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
              <TrendingDown className="h-6 w-6" />
              <h2 className="text-2xl font-bold">Resultados</h2>
            </div>

            {result ? (
              <div className="space-y-6">
                <div>
                  <p className="text-brand-white-off text-sm mb-1">Salario Neto Mensual</p>
                  <p className="text-4xl font-bold">
                    €{result.monthlyNetSalary.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-brand-white-off text-sm mb-1">Salario Neto Anual</p>
                    <p className="text-2xl font-bold">
                      €{result.annualNetSalary.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  </div>
                  <div>
                    <p className="text-brand-white-off text-sm mb-1">Tasa Efectiva</p>
                    <p className="text-2xl font-bold text-red-300">
                      {result.effectiveRate.toFixed(2)}%
                    </p>
                  </div>
                </div>

                <div className="border-t border-brand-white-off/20 pt-4">
                  <p className="text-brand-white-off text-sm mb-2">Desglose de Retenciones</p>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Retención IRPF:</span>
                      <span className="font-semibold text-red-300">
                        €{result.annualIrpfDeduction.toLocaleString("es-ES", { maximumFractionDigits: 2 })}
                      </span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-brand-white-off/20">
                      <span className="font-semibold">Total Retenciones:</span>
                      <span className="font-bold text-red-300">
                        €{result.totalDeductions.toLocaleString("es-ES", { maximumFractionDigits: 2 })}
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
            <h3 className="font-bold text-brand-black mb-3">Fórmula del Salario Neto</h3>
            <div className="bg-brand-white-pure p-4 rounded-lg font-mono text-sm mb-4">
              Neto = Bruto - (Bruto × IRPF)
            </div>
            <ul className="space-y-2 text-sm text-gray-700">
              <li><span className="font-semibold">Bruto</span> = Salario bruto anual</li>
              <li><span className="font-semibold">IRPF</span> = Tasa de retención del impuesto</li>
              <li><span className="font-semibold">Neto</span> = Salario que recibes efectivamente</li>
            </ul>
            <p className="mt-3 text-xs text-gray-600 italic">
              Nota: Esta calculadora no incluye la cotización a la Seguridad Social
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
