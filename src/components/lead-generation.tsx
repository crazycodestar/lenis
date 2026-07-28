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
import { LeadVerticalCarousel } from "./lead-vertical-carousel";
import { LeadDataTable } from "./lead-table-data";

export const LeadGeneration = () => {
  return (
    <Section>
      <SectionContent className="pb-0 flex flex-col gap-12">
        <FeatureHeader>
          <FeatureTitle>
            Find leads that are interested in your product.
          </FeatureTitle>
          <div className="flex flex-col gap-4">
            <FeatureDescription>
              Simply describe your ICP, find leads, and watch them flow in. With
              advanced AI qualification, Lenis ensures that every lead you
              receive precisely matches your criteria.
              <Button
                variant="ghost"
                className="w-fit -ml-2.5 text-foreground"
                nativeButton={false}
                render={<Link to="/product/lead-generation" />}
              >
                Explore lead generation <ArrowRightIcon />
              </Button>
            </FeatureDescription>
          </div>
        </FeatureHeader>
        <Features className="lg:grid-cols-3 pb-0">
          <FeatureItem className="col-span-2">
            <FeatureItemImage>
              <LeadDataTable />
            </FeatureItemImage>
            <FeatureItemContent>
              <FeatureItemTitle>
                Meet your best leads from day one
              </FeatureItemTitle>
              <FeatureItemDescription className="max-w-md">
                Lenis automatically finds leads that match your ICP, so you can
                start selling right away.
              </FeatureItemDescription>
            </FeatureItemContent>
          </FeatureItem>
          <FeatureItem>
            <FeatureItemImage>
              <LeadVerticalCarousel />
            </FeatureItemImage>
            <FeatureItemContent className="lg:pl-6">
              <FeatureItemTitle>
                Meet your best leads from day one
              </FeatureItemTitle>
              <FeatureItemDescription>
                Lenis automatically finds leads that match your ICP, so you can
                start selling right away.
              </FeatureItemDescription>
            </FeatureItemContent>
          </FeatureItem>
        </Features>
      </SectionContent>
    </Section>
  );
};
