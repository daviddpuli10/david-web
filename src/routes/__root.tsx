import {
  Outlet,
  createRootRoute,
  useRouterState,
} from "@tanstack/react-router";
import { Toaster } from "react-hot-toast";
import { TRPCReactProvider } from "~/trpc/react";

export const Route = createRootRoute({
  component: RootComponent,
  head: () => ({
    meta: [
      {
        title: "David Pulido — Equity Research & Investment Analysis",
      },
      {
        name: "description",
        content: "Equity research, DCF modeling, and quantitative strategies. ADE Student at UAM, Equity Analyst at Arcanix Fund, Audit Intern at PwC Financial Services.",
      },
      {
        name: "keywords",
        content: "equity research, investment analysis, DCF modeling, financial analysis, portfolio management, L/S equity",
      },
      {
        property: "og:title",
        content: "David Pulido — Equity Research & Investment Analysis",
      },
      {
        property: "og:description",
        content: "Equity research, DCF modeling, and quantitative strategies. ADE Student at UAM, Equity Analyst at Arcanix Fund, Audit Intern at PwC Financial Services.",
      },
    ],
  }),
});

function RootComponent() {
  const isFetching = useRouterState({ select: (s) => s.isLoading });

  if (isFetching) {
    return <div>Loading...</div>;
  }

  return (
    <TRPCReactProvider>
      <Toaster position="top-right" />
      <Outlet />
    </TRPCReactProvider>
  );
}
