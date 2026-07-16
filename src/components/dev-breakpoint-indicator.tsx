import { useEffect, useState } from "react";

const breakpoints = [
  { name: "2xl", query: "(min-width: 1536px)", minWidth: 1536 },
  { name: "xl", query: "(min-width: 1280px)", minWidth: 1280 },
  { name: "lg", query: "(min-width: 1024px)", minWidth: 1024 },
  { name: "md", query: "(min-width: 768px)", minWidth: 768 },
  { name: "sm", query: "(min-width: 640px)", minWidth: 640 },
] as const;

function getBreakpoint(width: number) {
  for (const breakpoint of breakpoints) {
    if (width >= breakpoint.minWidth) {
      return breakpoint.name;
    }
  }

  return "default";
}

function DevBreakpointIndicator() {
  const [breakpoint, setBreakpoint] = useState("default");
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const update = () => {
      setWidth(window.innerWidth);
      setBreakpoint(getBreakpoint(window.innerWidth));
    };

    update();

    const mediaQueries = breakpoints.map(({ query }) => window.matchMedia(query));
    mediaQueries.forEach((mediaQuery) => {
      mediaQuery.addEventListener("change", update);
    });
    window.addEventListener("resize", update);

    return () => {
      mediaQueries.forEach((mediaQuery) => {
        mediaQuery.removeEventListener("change", update);
      });
      window.removeEventListener("resize", update);
    };
  }, []);

  if (!import.meta.env.DEV) {
    return null;
  }

  return (
    <div
      className="fixed bottom-4 left-4 z-9999 rounded-md border border-border bg-background/90 px-2.5 py-1.5 font-mono text-xs text-muted-foreground shadow-sm backdrop-blur-sm"
      aria-hidden="true"
    >
      <span className="text-foreground">{breakpoint}</span>
      <span className="text-muted-foreground"> · {width}px</span>
    </div>
  );
}

export { DevBreakpointIndicator };
