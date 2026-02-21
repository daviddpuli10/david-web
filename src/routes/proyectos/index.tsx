import { createFileRoute } from "@tanstack/react-router";
import { PageLayout } from "~/components/PageLayout";
import { ProyectosContent } from "~/components/ProyectosContent";

export const Route = createFileRoute("/proyectos/")({
  component: ProyectosPage,
});

function ProyectosPage() {
  return (
    <PageLayout>
      <ProyectosContent />
    </PageLayout>
  );
}
