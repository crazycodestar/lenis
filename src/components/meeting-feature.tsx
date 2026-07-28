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
import { MeetingCalendar } from "./meeting-calendar";

export const MeetingFeature = () => {
  return (
    <Section>
      <SectionContent className="pb-0 flex flex-col gap-12">
        <FeatureHeader>
          <FeatureTitle>
            Walk into every meeting prepared, and leave with notes taken.
          </FeatureTitle>
          <div className="flex flex-col gap-4">
            <FeatureDescription>
              Schedule calls that sync with your calendar, pull client context
              into one place before you join, and let AI capture the
              conversation so nothing slips through.
              <Button
                variant="ghost"
                className="w-fit -ml-2.5 text-foreground"
                nativeButton={false}
                render={<Link to="/product/meetings" />}
              >
                Explore meetings <ArrowRightIcon />
              </Button>
            </FeatureDescription>
          </div>
        </FeatureHeader>
        <Features className="lg:grid-cols-2 pb-0">
          <FeatureItem className="lg:col-span-2">
            <FeatureItemImage>
              <MeetingCalendar />
            </FeatureItemImage>
            <FeatureItemContent>
              <FeatureItemTitle>
                Schedule meetings that sync with your calendar
              </FeatureItemTitle>
              <FeatureItemDescription className="max-w-md">
                Book meetings from Lenis and keep everything in sync with your
                calendar, with no double-bookings and no back-and-forth over
                availability.
              </FeatureItemDescription>
            </FeatureItemContent>
          </FeatureItem>
          {/* <FeatureItem>
            <FeatureItemImage>
              <div className="min-h-[450px]"></div>
            </FeatureItemImage>
            <FeatureItemContent>
              <FeatureItemTitle>
                All client context in one place
              </FeatureItemTitle>
              <FeatureItemDescription className="max-w-md">
                Pull emails, notes, and deal history into a single brief so you
                can prepare for every meeting without hunting across tools.
              </FeatureItemDescription>
            </FeatureItemContent>
          </FeatureItem>
          <FeatureItem>
            <FeatureItemImage>
              <div className="min-h-[450px]"></div>
            </FeatureItemImage>
            <FeatureItemContent className="lg:pl-6">
              <FeatureItemTitle>AI note-taking in every call</FeatureItemTitle>
              <FeatureItemDescription>
                Let Lenis capture key points, action items, and next steps
                during the meeting, so you can stay present and still leave with
                a clear record.
              </FeatureItemDescription>
            </FeatureItemContent>
          </FeatureItem> */}
        </Features>
      </SectionContent>
    </Section>
  );
};
