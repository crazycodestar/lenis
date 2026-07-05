import { ArrowRight } from "lucide-react";

import { FindLeadsForm } from "@/components/find-leads-form";

export function Hero() {
  return (
    <section className="container mx-auto flex flex-col items-center px-6 py-24 text-center">
      <a
        href="#"
        className="animate-hero-enter-blur group mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        style={{ animationDelay: "1300ms" }}
      >
        <span className="font-medium text-foreground">
          From prompt to pipeline: how AI finds your best leads
        </span>
        <ArrowRight className="size-4 shrink-0 text-foreground transition-transform group-hover:translate-x-0.5" />
      </a>

      <h1
        className="animate-hero-enter max-w-4xl text-4xl font-medium tracking-normal text-pretty text-muted-foreground sm:text-5xl"
        style={{ animationDelay: "0ms" }}
      >
        <span className="text-foreground">
          Find, qualify, and manage leads with AI.
        </span>{" "}
        Describe your ideal customer and Lenis handles the rest
      </h1>

      <FindLeadsForm
        className="animate-hero-enter mt-8 max-w-xl"
        style={{ animationDelay: "300ms" }}
      />

      <div
        className="animate-hero-enter mt-24 aspect-video w-full rounded-lg bg-muted"
        style={{ animationDelay: "600ms" }}
      />
    </section>
  );
}
