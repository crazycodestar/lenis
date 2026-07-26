import { Link } from "@tanstack/react-router";
import { Section, SectionContent } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

export function Cta() {
  return (
    <Section>
      <SectionContent className="border-none px-px py-0 bg-repeat-y bg-[repeating-linear-gradient(to_bottom,var(--border)_0_50%,transparent_50%_100%)] bg-size-[100%_20px]">
        <div className="relative overflow-hidden bg-background py-24">
          <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] bg-size-[16px_16px] mask-[radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
          <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 text-center">
            <h2 className="text-2xl font-medium tracking-normal text-pretty text-foreground sm:text-3xl">
              Start finding better leads today
            </h2>
            <p className="text-muted-foreground text-xl">
              Describe your ideal customer and Lenis builds the pipeline, so
              your team spends time closing, not searching.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button
                className="h-9 px-5"
                nativeButton={false}
                render={<Link to="/pricing" />}
              >
                Get started free
              </Button>
              <Button
                variant="outline"
                className="h-9 px-5"
                nativeButton={false}
                render={<Link to="/contact" />}
              >
                Talk to sales
              </Button>
            </div>
          </div>
        </div>
      </SectionContent>
    </Section>
  );
}
