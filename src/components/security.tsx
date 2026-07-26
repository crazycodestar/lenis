import { Link } from "@tanstack/react-router";
import { ArrowRightIcon } from "lucide-react";
import { Section, SectionContent } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import {
  FeatureCard,
  FeatureCardContent,
  FeatureCardDescription,
  FeatureCardImage,
  FeatureCardTitle,
} from "@/components/ui/feature-card";
import { cn } from "@/lib/utils";

const features = [
  {
    title: "Role-based access control",
    description:
      "Give every seat the right permissions, from SDRs to admins, without exposing sensitive pipeline data.",
  },
  {
    title: "SOC 2 & GDPR compliance",
    description:
      "Enterprise-grade controls for data handling, retention, and privacy so you can sell with confidence.",
  },
  {
    title: "SSO integration",
    description:
      "Connect Okta, Azure AD, Google Workspace, and more so your team signs in the way IT already trusts.",
  },
] as const;

export function Security() {
  return (
    <Section id="security" className="security bg-background">
      <SectionContent className="flex flex-col gap-12 px-0">
        <div className="flex flex-col px-6">
          <h2 className="mb-1 text-2xl font-medium tracking-normal text-pretty text-foreground sm:text-3xl">
            Ready for Enterprise
          </h2>
          <p className="mb-4 text-muted-foreground text-xl max-w-2xl">
            Security and compliance built in, so IT can approve Lenis as fast as
            your sales team can adopt it.
          </p>
          <Button
            variant="ghost"
            className="w-fit -ml-2 text-foreground"
            nativeButton={false}
            render={<Link to="/contact" />}
          >
            Talk to security <ArrowRightIcon />
          </Button>
        </div>
        <div className="overflow-x-auto scrollbar-hide">
          <div className="grid w-fit gap-3 grid-cols-[repeat(3,minmax(350px,1fr))]">
            {features.map((feature, index) => (
              <div
                key={feature.title}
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
