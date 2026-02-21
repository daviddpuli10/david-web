import { createFileRoute, Link } from "@tanstack/react-router";
import { PageLayout } from "~/components/PageLayout";
import { InvestmentReturnCalculator } from "~/components/InvestmentReturnCalculator";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/herramientas/investment-return/")({
  component: InvestmentReturnCalculatorPage,
});

function InvestmentReturnCalculatorPage() {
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
          <h1 className="text-5xl font-bold mb-4">Calculadora de Retorno de Inversión</h1>
          <p className="text-xl text-brand-white-off max-w-3xl">
            Calcula el retorno de tus inversiones considerando inflación, comisiones y contribuciones periódicas para tomar decisiones informadas.
          </p>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-20 bg-brand-white-off">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InvestmentReturnCalculator />
        </div>
      </section>

      {/* Information Section */}
      <section className="py-20 bg-brand-white-pure">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-brand-black mb-6">Entendiendo los Retornos de Inversión</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-4">
              El retorno de inversión (ROI) mide la ganancia o pérdida generada por una inversión en relación con la 
              cantidad invertida. Es fundamental comprender tanto los retornos nominales como los retornos reales 
              ajustados por inflación para evaluar el verdadero crecimiento de tu patrimonio.
            </p>
            <h3 className="text-2xl font-bold text-brand-black mt-8 mb-4">Métricas Clave</h3>
            <ul className="space-y-2 text-gray-700">
              <li><strong>CAGR (Tasa de Crecimiento Anual Compuesta):</strong> La tasa de retorno anual constante que habría producido el mismo resultado final.</li>
              <li><strong>Retorno Total:</strong> El cambio porcentual total en el valor de la inversión.</li>
              <li><strong>Retorno Real:</strong> El retorno ajustado por inflación, que refleja el verdadero poder adquisitivo ganado.</li>
              <li><strong>Retorno Neto:</strong> El retorno después de deducir todas las comisiones y gastos.</li>
            </ul>
            <h3 className="text-2xl font-bold text-brand-black mt-8 mb-4">Impacto de las Comisiones</h3>
            <p className="text-gray-700 mb-4">
              Las comisiones pueden tener un impacto significativo en tus retornos a largo plazo. Una diferencia de solo 
              el 1% en comisiones anuales puede resultar en decenas de miles de euros menos después de décadas de inversión.
            </p>
            <ul className="space-y-2 text-gray-700">
              <li><strong>Comisiones de Gestión:</strong> Cobradas por fondos de inversión y gestores de patrimonio.</li>
              <li><strong>Comisiones de Transacción:</strong> Pagadas al comprar o vender activos.</li>
              <li><strong>Comisiones de Custodia:</strong> Por mantener tus valores en una cuenta.</li>
              <li><strong>Ratio de Gastos:</strong> El porcentaje anual total de gastos de un fondo.</li>
            </ul>
            <h3 className="text-2xl font-bold text-brand-black mt-8 mb-4">La Importancia de la Inflación</h3>
            <p className="text-gray-700 mb-4">
              La inflación erosiona el poder adquisitivo de tu dinero con el tiempo. Un retorno del 8% puede parecer 
              excelente, pero si la inflación es del 3%, tu retorno real es solo del 5%. Siempre considera los retornos 
              ajustados por inflación al planificar a largo plazo.
            </p>
            <h3 className="text-2xl font-bold text-brand-black mt-8 mb-4">Estrategias de Optimización</h3>
            <ul className="space-y-2 text-gray-700">
              <li>Minimiza las comisiones eligiendo fondos de bajo costo o ETFs.</li>
              <li>Mantén una perspectiva a largo plazo para beneficiarte del interés compuesto.</li>
              <li>Diversifica tus inversiones para gestionar el riesgo.</li>
              <li>Reinvierte los dividendos y ganancias de capital.</li>
              <li>Considera la eficiencia fiscal de tus inversiones.</li>
            </ul>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
