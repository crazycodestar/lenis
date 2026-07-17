import { ArrowRight } from "lucide-react";

import { FindLeadsForm } from "@/components/find-leads-form";
import { ProductDemo } from "@/components/product-demo";
import { Section, SectionContent } from "./ui/section";

export function Hero() {
  return (
    <Section>
      <SectionContent className="flex flex-col items-center text-center pb-0 sm:border-x-0 px-0">
        <div className="flex flex-col items-center px-6">
          <a
            href="#"
            className="animate-hero-enter-blur group mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            style={{ animationDelay: "1300ms" }}
          >
            <span className="font-medium text-foreground truncate max-w-[250px] sm:max-w-full">
              From prompt to pipeline: how AI finds your best leads
            </span>
            <ArrowRight className="size-4 shrink-0 text-foreground transition-transform group-hover:translate-x-0.5" />
          </a>

          <h1
            className="animate-hero-enter max-w-4xl text-4xl font-medium tracking-normal text-pretty text-muted-foreground sm:text-5xl"
            style={{ animationDelay: "0ms" }}
          >
            <span className="sm:hidden">
              <span className="text-foreground">Find leads with AI.</span> So
              you only focus on closing deals.
            </span>
            <span className="hidden sm:inline">
              <span className="text-foreground">
                Find, qualify, and manage leads with AI.
              </span>{" "}
              Describe your ideal customer and Lenis handles the rest
            </span>
          </h1>

          <FindLeadsForm
            className="animate-hero-enter mt-8 max-w-xl"
            style={{ animationDelay: "150ms" }}
          />
        </div>
        <div
          className="animate-hero-enter mt-24 w-full rounded-lg bg-muted p-1 mask-[linear-gradient(to_bottom,black,black_65%,transparent_100%)]"
          style={{ animationDelay: "600ms" }}
        >
          <ProductDemo />
        </div>
      </SectionContent>
    </Section>
  );
}
