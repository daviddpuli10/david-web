import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/portfolio/$ticker")({
  component: () => <Navigate to="/portfolio" />,
});
