import { Section, SectionContent } from "./ui/section";
import { cn } from "@/lib/utils";
import {
  FeatureCard,
  FeatureCardContent,
  FeatureCardDescription,
  FeatureCardImage,
  FeatureCardTitle,
} from "@/components/ui/feature-card";

const features = [
  {
    title: "Speed and precision",
    description: "Fast and accurate for your sales team.",
  },
  {
    title: "Reliable at scale",
    description: "Handles large volumes with ease.",
  },
  {
    title: "Crafted to perfection",
    description: "Built to fit your workflow.",
  },
];

export function AboutUs() {
  return (
    <Section>
      <SectionContent className="flex flex-col px-0 pb-3">
        <h2 className="px-6 max-w-4xl text-2xl font-medium tracking-normal text-pretty text-muted-foreground sm:text-3xl">
          <span className="text-foreground">
            Built for serious sales teams.
          </span>{" "}
          Lenis is engineered for speed, efficiency, and scale. We've crafted a
          tool that enables your sales team in every aspect of their workflow.
        </h2>
        <div className="overflow-x-auto scrollbar-hide mt-12">
          <div className="grid w-fit gap-3 grid-cols-[repeat(3,minmax(350px,1fr))]">
            {features.map((feature, index) => (
              <div
                key={index}
                className={cn(
                  !index && "pl-3",
                  index === features.length - 1 && "pr-3",
                )}
              >
                <FeatureCard className="h-full">
                  <FeatureCardImage />
                  <FeatureCardContent>
                    <FeatureCardTitle>
                      {feature.title}
                      {". "}
                      <FeatureCardDescription>
                        {feature.description}
                      </FeatureCardDescription>
                    </FeatureCardTitle>
                  </FeatureCardContent>
                </FeatureCard>
              </div>
            ))}
          </div>
        </div>
      </SectionContent>
    </Section>
  );
}
