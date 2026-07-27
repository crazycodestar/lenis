import { Section, SectionContent } from "@/components/ui/section";
import {
  FeatureItem,
  FeatureItemContent,
  FeatureItemDescription,
  FeatureItemImage,
  FeatureItemTitle,
  Features,
} from "./ui/features";
import { Button } from "./ui/button";
import { ArrowRightIcon } from "lucide-react";

export function DeveloperFeatures() {
  return (
    <Section id="developer-features" className="developer bg-background">
      <SectionContent className="flex flex-col gap-12">
        <div className="flex flex-col px-6">
          <h2 className="mb-1 text-2xl font-medium tracking-normal text-pretty text-foreground sm:text-3xl">
            Developer-friendly
          </h2>
          <p className="mb-4 text-muted-foreground text-xl max-w-2xl">
            Built with a focus on developer experience, Lenis is designed to be
            easy to integrate and extend.
          </p>
          <Button variant="ghost" className="w-fit text-foreground -ml-2">
            View Documentation <ArrowRightIcon />
          </Button>
        </div>
        <Features className="lg:grid-cols-2 pb-0 bg-[linear-gradient(to_bottom,var(--background),transparent_300px),linear-gradient(to_right,transparent,var(--border)_50%,transparent_100%)]">
          <FeatureItem>
            <FeatureItemImage>
              <div className="min-h-[450px]"></div>
            </FeatureItemImage>
            <FeatureItemContent>
              <FeatureItemTitle>
                Triggers and email follow-ups on autopilot
              </FeatureItemTitle>
              <FeatureItemDescription className="max-w-md">
                Kick off sequences from opens, replies, or custom events, and
                keep nudging leads with timely follow-ups until they engage.
              </FeatureItemDescription>
            </FeatureItemContent>
          </FeatureItem>
          <FeatureItem>
            <FeatureItemImage>
              <div className="min-h-[450px]"></div>
            </FeatureItemImage>
            <FeatureItemContent className="lg:pl-6">
              <FeatureItemTitle>Auto-respond in LinkedIn DMs</FeatureItemTitle>
              <FeatureItemDescription>
                Answer inbound LinkedIn messages instantly with context-aware
                replies, then hand off when a conversation turns into a real
                opportunity.
              </FeatureItemDescription>
            </FeatureItemContent>
          </FeatureItem>
          <FeatureItem className="lg:col-span-2">
            <FeatureItemImage>
              <div className="min-h-[450px]"></div>
            </FeatureItemImage>
            <FeatureItemContent className="flex flex-col items-center">
              <FeatureItemTitle>
                Triggers and email follow-ups on autopilot
              </FeatureItemTitle>
              <FeatureItemDescription className="max-w-md text-center">
                Kick off sequences from opens, replies, or custom events, and
                keep nudging leads with timely follow-ups until they engage.
              </FeatureItemDescription>
            </FeatureItemContent>
          </FeatureItem>
        </Features>
      </SectionContent>
    </Section>
  );
}
