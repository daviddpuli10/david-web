import { createFileRoute } from "@tanstack/react-router";
import { PageLayout } from "~/components/PageLayout";
import { ContactarContent } from "~/components/ContactarContent";

export const Route = createFileRoute("/contactar/")({
  component: ContactarPage,
});

function ContactarPage() {
  return (
    <PageLayout>
      <ContactarContent />
    </PageLayout>
  );
}
