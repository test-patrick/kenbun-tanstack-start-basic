import type { ReactNode } from "react";
import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";

export const Route = createRootRoute({
  head: () => ({ meta: [{ title: "Kenbun TanStack Start fixture" }] }),
  component: RootComponent,
});

function RootComponent() {
  return <RootDocument><Outlet /></RootDocument>;
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return <html><head><HeadContent /></head><body>{children}<Scripts /></body></html>;
}
