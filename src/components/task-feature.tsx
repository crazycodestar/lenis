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
import { TaskTable } from "./task-table";

export const TaskFeature = () => {
  return (
    <Section>
      <SectionContent className="pb-0 flex flex-col gap-12">
        <FeatureHeader>
          <FeatureTitle>
            Create tasks, assign them to your team, and let AI keep work moving.
          </FeatureTitle>
          <div className="flex flex-col gap-4">
            <FeatureDescription>
              Turn conversations and deal activity into clear next steps. Create
              and manage tasks in one place, assign them to teammates, and use
              AI to draft, prioritize, and follow up so nothing falls through.
              <Button
                variant="ghost"
                className="w-fit -ml-2.5 text-foreground"
                nativeButton={false}
                render={<Link to="/product/meetings" />}
              >
                Explore tasks <ArrowRightIcon />
              </Button>
            </FeatureDescription>
          </div>
        </FeatureHeader>
        <Features className="pb-0">
          <FeatureItem>
            <FeatureItemImage>
              <TaskTable />
            </FeatureItemImage>
            <FeatureItemContent>
              <FeatureItemTitle>
                Manage tasks and assign work across your team
              </FeatureItemTitle>
              <FeatureItemDescription className="max-w-md">
                Set due times, assign owners, and let AI create follow-ups so
                your team always knows what to do next.
              </FeatureItemDescription>
            </FeatureItemContent>
          </FeatureItem>
        </Features>
      </SectionContent>
    </Section>
  );
};
