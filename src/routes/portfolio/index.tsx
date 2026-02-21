import { createFileRoute } from "@tanstack/react-router";
import { PageLayout } from "~/components/PageLayout";
import { PortfolioContent } from "~/components/PortfolioContent";

export const Route = createFileRoute("/portfolio/")({
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="bg-brand-navy text-brand-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-serif font-bold mb-6">Cartera</h1>
          <p className="text-xl text-brand-off-white max-w-3xl">
            Seguimiento de inversiones y rendimiento de la cartera
          </p>
        </div>
      </section>

      <PortfolioContent />
    </PageLayout>
  );
}
