import { Link } from "@tanstack/react-router";
import { ArrowRightIcon } from "lucide-react";
import { Section, SectionContent } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

const integrations = [
  { name: "Notion", domain: "notion.so" },
  { name: "HubSpot", domain: "hubspot.com" },
  { name: "Stripe", domain: "stripe.com" },
  { name: "Slack", domain: "slack.com" },
  { name: "Salesforce", domain: "salesforce.com" },
  { name: "Intercom", domain: "intercom.com" },
  { name: "LinkedIn", domain: "linkedin.com" },
  { name: "Zoom", domain: "zoom.us" },
  { name: "Gmail", domain: "gmail.com" },
] as const;

export function Integrations() {
  return (
    <Section>
      <SectionContent className="border-none px-px py-0 bg-repeat-y bg-[repeating-linear-gradient(to_bottom,var(--border)_0_50%,transparent_50%_100%)] bg-size-[100%_20px]">
        <div className="relative bg-background py-24 flex flex-col items-center gap-12 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] bg-size-[16px_16px] mask-[radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
          <div className="relative z-10 flex flex-col items-center justify-center">
            <h2 className="mb-1 text-2xl font-medium tracking-normal text-pretty text-foreground sm:text-3xl">
              Integrates with your favorite tools
            </h2>
            <p className="mb-4 text-muted-foreground text-xl max-w-2xl text-center">
              Connect over 50+ tools so your entire business system talks to
              each other seamlessly.
            </p>
            <Button
              variant="ghost"
              className="text-foreground"
              nativeButton={false}
              render={<Link to="/integrations" />}
            >
              Browse integrations <ArrowRightIcon />
            </Button>
          </div>
          <div className="grid grid-cols-[repeat(9,70px)] gap-6 mask-[linear-gradient(to_right,transparent,black_30%,black_70%,transparent_100%)]">
            {integrations.map((integration) => (
              <div
                key={integration.domain}
                className="flex w-full aspect-square items-center justify-center bg-background rounded-lg border ring-2 ring-muted"
              >
                <img
                  src={`https://www.google.com/s2/favicons?domain=${integration.domain}&sz=64`}
                  alt={integration.name}
                  className="size-8"
                />
              </div>
            ))}
          </div>
        </div>
      </SectionContent>
    </Section>
  );
}
