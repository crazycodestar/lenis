import { Section, SectionContent } from "./ui/section";
import {
  FeatureCard,
  FeatureCardContent,
  FeatureCardDescription,
  FeatureCardImage,
  FeatureCardTitle,
} from "@/components/ui/feature-card";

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
            <div className="pl-3">
              <FeatureCard className="h-full">
                <FeatureCardImage className="flex items-center justify-center">
                  <img
                    src="/speed-and-precision.svg"
                    alt="Speed and precision"
                  />
                </FeatureCardImage>
                <FeatureCardContent>
                  <FeatureCardTitle>
                    Speed and precision.{" "}
                    <FeatureCardDescription>
                      Fast and accurate for your sales team.
                    </FeatureCardDescription>
                  </FeatureCardTitle>
                </FeatureCardContent>
              </FeatureCard>
            </div>
            <div>
              <FeatureCard className="h-full">
                <FeatureCardImage className="flex items-center justify-center">
                  <img src="/reliable-at-scale.svg" alt="Reliable at scale" />
                </FeatureCardImage>
                <FeatureCardContent>
                  <FeatureCardTitle>
                    Reliable at scale.{" "}
                    <FeatureCardDescription>
                      Handles large volumes with ease.
                    </FeatureCardDescription>
                  </FeatureCardTitle>
                </FeatureCardContent>
              </FeatureCard>
            </div>
            <div className="pr-3">
              <FeatureCard className="h-full">
                <FeatureCardImage className="flex items-center justify-center">
                  <img
                    src="/crafted-to-perfection.svg"
                    alt="Crafted to perfection"
                  />
                </FeatureCardImage>
                <FeatureCardContent>
                  <FeatureCardTitle>
                    Crafted to perfection.{" "}
                    <FeatureCardDescription>
                      Built to fit your workflow.
                    </FeatureCardDescription>
                  </FeatureCardTitle>
                </FeatureCardContent>
              </FeatureCard>
            </div>
          </div>
        </div>
      </SectionContent>
    </Section>
  );
}
