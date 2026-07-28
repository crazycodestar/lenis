import { Link } from "@tanstack/react-router";
import { ArrowRightIcon } from "lucide-react";
import { Section, SectionContent } from "./ui/section";
import {
  Features,
  FeatureItem,
  FeatureItemImage,
  FeatureItemTitle,
  FeatureItemDescription,
  FeatureItemContent,
  FeatureHeader,
  FeatureTitle,
  FeatureDescription,
} from "./ui/features";
import { Button } from "./ui/button";
import { LeadKanban } from "./lead-kanban";
import { ProcessIllustration } from "./process-illustration";
import { EmailIllustration } from "./email-illustration";

export const AutomationFeature = () => {
  return (
    <Section>
      <SectionContent className="pb-0 flex flex-col gap-12">
        <FeatureHeader>
          <FeatureTitle>
            Automate outreach that never drops the ball.
          </FeatureTitle>
          <div className="flex flex-col gap-4">
            <FeatureDescription>
              Set triggers once, then let Lenis handle email follow-ups and
              LinkedIn DM replies, so every conversation stays warm without you
              living in your inbox.
              <Button
                variant="ghost"
                className="w-fit -ml-2.5 text-foreground"
                nativeButton={false}
                render={<Link to="/product/automation" />}
              >
                Explore automation <ArrowRightIcon />
              </Button>
            </FeatureDescription>
          </div>
        </FeatureHeader>
        <Features className="lg:grid-cols-2 pb-0">
          <FeatureItem className="lg:col-span-2">
            <FeatureItemImage>
              <LeadKanban />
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
              <ProcessIllustration />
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
              <EmailIllustration />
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
        </Features>
      </SectionContent>
    </Section>
  );
};
