import { createFileRoute } from "@tanstack/react-router";
import { PageLayout } from "~/components/PageLayout";
import { CVContent } from "~/components/CVContent";

export const Route = createFileRoute("/cv/")({
  component: CVPage,
});

function CVPage() {
  return (
    <PageLayout>
      <CVContent />
    </PageLayout>
  );
}
