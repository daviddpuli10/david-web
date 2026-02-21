import { createFileRoute, Link } from "@tanstack/react-router";
import { PageLayout } from "~/components/PageLayout";
import { MortgageCalculator } from "~/components/MortgageCalculator";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/herramientas/mortgage/")({
  component: MortgageCalculatorPage,
});

function MortgageCalculatorPage() {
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
          <h1 className="text-5xl font-bold mb-4">Calculadora de Hipoteca</h1>
          <p className="text-xl text-brand-white-off max-w-3xl">
            Calcula tu pago mensual de hipoteca, intereses totales y visualiza el impacto del pago inicial en tu préstamo inmobiliario.
          </p>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-20 bg-brand-white-off">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MortgageCalculator />
        </div>
      </section>

      {/* Information Section */}
      <section className="py-20 bg-brand-white-pure">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-brand-black mb-6">Entendiendo tu Hipoteca</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-4">
              Una hipoteca es un préstamo utilizado para comprar bienes inmuebles, donde la propiedad sirve como garantía. 
              Los pagos mensuales incluyen tanto el principal (el monto prestado) como los intereses.
            </p>
            <h3 className="text-2xl font-bold text-brand-black mt-8 mb-4">Factores Clave</h3>
            <ul className="space-y-2 text-gray-700">
              <li><strong>Precio de la Propiedad:</strong> El valor total del inmueble que deseas comprar.</li>
              <li><strong>Pago Inicial:</strong> La cantidad que pagas por adelantado, generalmente entre el 10% y el 20% del precio.</li>
              <li><strong>Tasa de Interés:</strong> El costo anual del préstamo, expresado como porcentaje.</li>
              <li><strong>Plazo del Préstamo:</strong> El tiempo que tienes para pagar la hipoteca, típicamente 15, 20 o 30 años.</li>
              <li><strong>LTV (Loan-to-Value):</strong> La relación entre el monto del préstamo y el valor de la propiedad.</li>
            </ul>
            <h3 className="text-2xl font-bold text-brand-black mt-8 mb-4">Consejos Importantes</h3>
            <ul className="space-y-2 text-gray-700">
              <li>Un pago inicial mayor reduce tu pago mensual y el interés total pagado.</li>
              <li>Las tasas de interés más bajas pueden ahorrar miles de euros durante la vida del préstamo.</li>
              <li>Considera los costos adicionales como impuestos, seguros y mantenimiento.</li>
              <li>Evalúa si puedes hacer pagos adicionales para reducir el plazo y los intereses.</li>
            </ul>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
