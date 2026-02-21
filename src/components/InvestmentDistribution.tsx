import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

const investmentData = [
  {
    name: "RENTA VARIABLE",
    value: 65,
    label: "RENTA VARIABLE: 65.0 %",
    color: "#1a2332", // brand-navy - darkest for largest allocation
  },
  {
    name: "RENTA FIJA",
    value: 15,
    label: "RENTA FIJA: 15.0 %",
    color: "#047857", // Medium green/teal
  },
  {
    name: "CRYPTO",
    value: 10,
    label: "CRYPTO: 10.0 %",
    color: "#10b981", // brand-green-light - bright green
  },
  {
    name: "LIQUIDEZ",
    value: 10,
    label: "LIQUIDEZ: 10.0 %",
    color: "#6ee7b7", // Light green/teal
  },
];

const renderCustomLabel = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
  name,
}: any) => {
  const RADIAN = Math.PI / 180;
  const radius = outerRadius + 30;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="#1a2332"
      textAnchor={x > cx ? "start" : "end"}
      dominantBaseline="central"
      className="text-xs font-bold uppercase"
    >
      {`${name}: ${(percent * 100).toFixed(1)} %`}
    </text>
  );
};

export function InvestmentDistribution() {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <h2 className="text-3xl font-bold text-brand-navy mb-8">Global:</h2>

        {/* Two-column layout: text on left, chart on right */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left column: Numbered List */}
          <div>
            <ol className="space-y-4 text-brand-text-secondary leading-relaxed">
              <li className="flex gap-3">
                <span className="font-bold text-brand-navy shrink-0">1.</span>
                <div>
                  <span className="font-bold text-brand-navy">RENTA VARIABLE:</span>{" "}
                  Acciones y fondos indexados globales enfocados en crecimiento a largo plazo, 
                  diversificados geográficamente y por sectores.
                </div>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-brand-navy shrink-0">2.</span>
                <div>
                  <span className="font-bold text-brand-navy">RENTA FIJA:</span>{" "}
                  Bonos gubernamentales y corporativos de alta calidad que proporcionan 
                  estabilidad e ingresos predecibles.
                </div>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-brand-navy shrink-0">3.</span>
                <div>
                  <span className="font-bold text-brand-navy">CRYPTO:</span>{" "}
                  Pequeña asignación a criptomonedas como Bitcoin y Ethereum para 
                  diversificación y exposición a innovación blockchain.
                </div>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-brand-navy shrink-0">4.</span>
                <div>
                  <span className="font-bold text-brand-navy">LIQUIDEZ:</span>{" "}
                  Efectivo en cuentas de alta remuneración para flexibilidad y 
                  oportunidades de inversión.
                </div>
              </li>
            </ol>
          </div>

          {/* Right column: Donut Chart */}
          <div className="flex justify-center">
            <ResponsiveContainer width="100%" height={500}>
              <PieChart>
                <Pie
                  data={investmentData}
                  cx="50%"
                  cy="50%"
                  labelLine={{
                    stroke: "#9ca3af",
                    strokeWidth: 1,
                  }}
                  label={renderCustomLabel}
                  outerRadius={120}
                  innerRadius={70}
                  fill="#8884d8"
                  dataKey="value"
                  paddingAngle={2}
                >
                  {investmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                    padding: "8px 12px",
                  }}
                  formatter={(value: number) => [`${value.toFixed(1)}%`, "Porcentaje"]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
