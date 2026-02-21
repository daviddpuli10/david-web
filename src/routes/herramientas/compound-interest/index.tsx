import { createFileRoute, Link } from "@tanstack/react-router";
import { PageLayout } from "~/components/PageLayout";
import { CompoundInterestCalculator } from "~/components/CompoundInterestCalculator";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/herramientas/compound-interest/")({
  component: CompoundInterestCalculatorPage,
});

function CompoundInterestCalculatorPage() {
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
          <h1 className="text-5xl font-bold mb-4">Calculadora de Interés Compuesto</h1>
          <p className="text-xl text-brand-white-off max-w-3xl">
            Calcula el crecimiento de tus inversiones con interés compuesto y visualiza el poder de la capitalización a largo plazo.
          </p>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-20 bg-brand-white-off">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CompoundInterestCalculator />
        </div>
      </section>

      {/* Information Section */}
      <section className="py-20 bg-brand-white-pure">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-brand-black mb-6">¿Qué es el Interés Compuesto?</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-4">
              El interés compuesto es el interés calculado sobre el capital inicial y también sobre los intereses acumulados 
              de períodos anteriores. A menudo se le llama "interés sobre interés" y hace que una suma crezca a un ritmo 
              más rápido que el interés simple.
            </p>
            <p className="text-gray-700 mb-4">
              Albert Einstein supuestamente lo llamó "la octava maravilla del mundo" y dijo: "Quien lo entiende, lo gana; 
              quien no lo entiende, lo paga."
            </p>
            <h3 className="text-2xl font-bold text-brand-black mt-8 mb-4">Factores Clave</h3>
            <ul className="space-y-2 text-gray-700">
              <li><strong>Capital Inicial:</strong> La cantidad de dinero que inviertes al principio.</li>
              <li><strong>Tasa de Interés:</strong> El porcentaje de retorno anual que esperas obtener.</li>
              <li><strong>Frecuencia de Capitalización:</strong> Con qué frecuencia se calcula y añade el interés (anual, mensual, diaria, etc.).</li>
              <li><strong>Tiempo:</strong> Cuánto tiempo permanece invertido el dinero.</li>
              <li><strong>Contribuciones Adicionales:</strong> Depósitos regulares que aumentan el capital.</li>
            </ul>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
