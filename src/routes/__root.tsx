import { Outlet, createRootRoute } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { lazy, Suspense } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { DevBreakpointIndicator } from "@/components/dev-breakpoint-indicator";

const NotFound = lazy(() =>
  import("@/components/not-found").then((m) => ({ default: m.NotFound })),
);

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: () => (
    <Suspense fallback={null}>
      <NotFound />
    </Suspense>
  ),
});

function RootLayout() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <Navbar />
      <Outlet />
      <Footer />
      <DevBreakpointIndicator />
      {import.meta.env.DEV && (
        <TanStackRouterDevtools position="bottom-right" />
      )}
    </div>
  );
}
