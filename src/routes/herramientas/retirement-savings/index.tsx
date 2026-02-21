import { createFileRoute, Link } from "@tanstack/react-router";
import { PageLayout } from "~/components/PageLayout";
import { RetirementSavingsCalculator } from "~/components/RetirementSavingsCalculator";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/herramientas/retirement-savings/")({
  component: RetirementSavingsCalculatorPage,
});

function RetirementSavingsCalculatorPage() {
  return (
    <PageLayout>
      {/* Header */}
      <section className="bg-gradient-to-br from-brand-blue-dark to-brand-blue-neon text-brand-white-pure py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/herramientas"
            className="inline-flex items-center gap-2 text-brand-white-off hover:text-brand-white-pure mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver a Herramientas
          </Link>
          <h1 className="text-5xl font-bold mb-4">Calculadora de Ahorro para la Jubilación</h1>
          <p className="text-xl text-brand-white-off max-w-3xl">
            Planifica tu jubilación calculando cuánto necesitas ahorrar y qué ingreso mensual puedes esperar durante tus años dorados.
          </p>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-20 bg-brand-white-off">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RetirementSavingsCalculator />
        </div>
      </section>

      {/* Information Section */}
      <section className="py-20 bg-brand-white-pure">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-brand-black mb-6">Planificación de la Jubilación</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-4">
              La planificación de la jubilación es crucial para asegurar tu bienestar financiero en los años posteriores 
              a tu vida laboral. Cuanto antes comiences a ahorrar, más tiempo tendrá tu dinero para crecer mediante el 
              interés compuesto.
            </p>
            <h3 className="text-2xl font-bold text-brand-black mt-8 mb-4">Conceptos Importantes</h3>
            <ul className="space-y-2 text-gray-700">
              <li><strong>Regla del 4%:</strong> Una estrategia que sugiere retirar el 4% de tus ahorros anualmente para que duren 30 años.</li>
              <li><strong>Tasa de Reemplazo:</strong> El porcentaje de tu ingreso pre-jubilación que necesitarás durante la jubilación (típicamente 70-80%).</li>
              <li><strong>Inflación:</strong> El aumento general de precios que reduce el poder adquisitivo con el tiempo.</li>
              <li><strong>Diversificación:</strong> Distribuir tus inversiones entre diferentes activos para reducir el riesgo.</li>
            </ul>
            <h3 className="text-2xl font-bold text-brand-black mt-8 mb-4">Estrategias de Ahorro</h3>
            <ul className="space-y-2 text-gray-700">
              <li>Comienza a ahorrar lo antes posible para aprovechar el interés compuesto.</li>
              <li>Aumenta tus contribuciones gradualmente a medida que aumenta tu salario.</li>
              <li>Aprovecha las aportaciones del empleador si están disponibles.</li>
              <li>Considera planes de pensiones privados y cuentas de ahorro fiscalmente ventajosas.</li>
              <li>Revisa y ajusta tu plan regularmente según cambien tus circunstancias.</li>
            </ul>
            <h3 className="text-2xl font-bold text-brand-black mt-8 mb-4">Factores a Considerar</h3>
            <ul className="space-y-2 text-gray-700">
              <li>Esperanza de vida y salud personal</li>
              <li>Estilo de vida deseado durante la jubilación</li>
              <li>Costos de atención médica</li>
              <li>Inflación y poder adquisitivo futuro</li>
              <li>Otras fuentes de ingresos (pensión pública, alquileres, etc.)</li>
            </ul>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
