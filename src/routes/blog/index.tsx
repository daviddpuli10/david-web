import { createFileRoute } from "@tanstack/react-router";
import { PageLayout } from "~/components/PageLayout";
import { BlogContent } from "~/components/BlogContent";

export const Route = createFileRoute("/blog/")({
  component: BlogPage,
});

function BlogPage() {
  return (
    <PageLayout>
      <BlogContent />
    </PageLayout>
  );
}
