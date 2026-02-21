import { createFileRoute, Link } from "@tanstack/react-router";
import { PageLayout } from "~/components/PageLayout";
import { GrossToNetCalculator } from "~/components/GrossToNetCalculator";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/herramientas/gross-to-net/")({
  component: GrossToNetCalculatorPage,
});

function GrossToNetCalculatorPage() {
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
          <h1 className="text-5xl font-bold mb-4">Calculadora Bruto a Neto</h1>
          <p className="text-xl text-brand-white-off max-w-3xl">
            Calcula tu salario neto anual y mensual a partir del salario bruto, considerando únicamente las retenciones de IRPF 
            (con progresividad de la Comunidad de Madrid). Esta calculadora no incluye las cotizaciones a la Seguridad Social.
          </p>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-20 bg-brand-white-off">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GrossToNetCalculator />
        </div>
      </section>

      {/* Information Section */}
      <section className="py-20 bg-brand-white-pure">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-brand-black mb-6">Entendiendo tu Nómina</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-4">
              El salario bruto es la cantidad total que tu empleador paga por tu trabajo antes de aplicar cualquier deducción. 
              El salario neto es lo que realmente recibes en tu cuenta bancaria después de las retenciones de IRPF. 
              Ten en cuenta que esta calculadora no incluye las cotizaciones a la Seguridad Social, que también se deducen de tu nómina.
            </p>
            <h3 className="text-2xl font-bold text-brand-black mt-8 mb-4">Conceptos Clave</h3>
            <ul className="space-y-2 text-gray-700">
              <li><strong>Salario Bruto:</strong> La cantidad total acordada en tu contrato antes de impuestos y cotizaciones.</li>
              <li><strong>IRPF (Impuesto sobre la Renta):</strong> Retención a cuenta del impuesto sobre la renta que se aplica progresivamente según tu nivel de ingresos.</li>
              <li><strong>Salario Neto:</strong> La cantidad que recibes después de aplicar las retenciones de IRPF.</li>
            </ul>
            <h3 className="text-2xl font-bold text-brand-black mt-8 mb-4">Factores que Afectan tu IRPF</h3>
            <p className="text-gray-700 mb-4">
              El IRPF es un impuesto progresivo, lo que significa que se aplican diferentes tipos impositivos según tramos de renta. 
              A mayor nivel de ingresos, mayor es el tipo marginal que se aplica a cada tramo adicional.
            </p>
            <h4 className="text-xl font-semibold text-brand-black mt-6 mb-3">Progresividad en la Comunidad de Madrid (2024)</h4>
            <p className="text-gray-700 mb-3">
              El IRPF se compone de dos partes: la parte estatal (común para toda España) y la parte autonómica (específica de cada comunidad). 
              Esta calculadora aplica los tramos vigentes en 2024 para la Comunidad de Madrid:
            </p>
            <div className="bg-brand-white-off p-4 rounded-lg mb-4">
              <p className="font-semibold text-brand-black mb-2">Tramos Estatales:</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Hasta 12.450€: 19%</li>
                <li>De 12.450€ a 20.200€: 24%</li>
                <li>De 20.200€ a 35.200€: 30%</li>
                <li>De 35.200€ a 60.000€: 37%</li>
                <li>De 60.000€ a 300.000€: 45%</li>
                <li>Más de 300.000€: 47%</li>
              </ul>
              <p className="font-semibold text-brand-black mt-4 mb-2">Tramos Autonómicos (Madrid):</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Hasta 12.960€: 8,5%</li>
                <li>De 12.960€ a 19.500€: 10,7%</li>
                <li>De 19.500€ a 35.500€: 12,8%</li>
                <li>De 35.500€ a 60.000€: 17,4%</li>
                <li>Más de 60.000€: 20,5%</li>
              </ul>
            </div>
            <h4 className="text-xl font-semibold text-brand-black mt-6 mb-3">Otros Factores</h4>
            <ul className="space-y-2 text-gray-700">
              <li>Situación familiar: número de hijos, estado civil, dependientes a cargo.</li>
              <li>Tipo de contrato: indefinido, temporal, prácticas.</li>
              <li>Deducciones aplicables: vivienda habitual (contratos anteriores a 2013), aportaciones a planes de pensiones, etc.</li>
            </ul>
            <h3 className="text-2xl font-bold text-brand-black mt-8 mb-4">Importante</h3>
            <p className="text-gray-700 mb-4">
              Esta calculadora proporciona una estimación aproximada considerando únicamente las retenciones de IRPF. 
              La retención de IRPF real depende de múltiples factores personales y puede variar.
            </p>
            <p className="text-gray-700">
              <strong>Nota:</strong> Esta calculadora no incluye las cotizaciones a la Seguridad Social (típicamente 6,35% para trabajadores por cuenta ajena), 
              que también se deducen de tu salario bruto. Además, el empleador paga cotizaciones adicionales a la Seguridad Social 
              (aproximadamente 30% adicional) que no se descuentan de tu salario bruto pero representan un costo para la empresa.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
