import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRightIcon, BookOpenIcon, ExternalLinkIcon, PlayIcon } from "lucide-react";
import { Section, SectionContent } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/customers")({
  component: CustomersPage,
});

type CtaType = "story" | "video" | "site";

const customers: {
  company: string;
  logo: string;
  industry: string;
  result: string;
  cta: CtaType;
  href: string;
}[] = [
  {
    company: "Granola",
    logo: "/logos/granola.svg",
    industry: "Productivity",
    result: "2× more qualified meetings booked per rep",
    cta: "story",
    href: "#",
  },
  {
    company: "Attio",
    logo: "/logos/Attio.svg",
    industry: "CRM",
    result: "Cut prospecting time by 50%",
    cta: "video",
    href: "#",
  },
  {
    company: "Linear",
    logo: "/logos/linear.svg",
    industry: "Software",
    result: "Pipeline coverage up 40% in one quarter",
    cta: "site",
    href: "#",
  },
  {
    company: "Clerk",
    logo: "/logos/clerk.svg",
    industry: "Auth",
    result: "SDR team hit quota 3 weeks early",
    cta: "story",
    href: "#",
  },
  {
    company: "Figma",
    logo: "/logos/Figma.svg",
    industry: "Design",
    result: "Unified outreach across email and LinkedIn",
    cta: "video",
    href: "#",
  },
  {
    company: "Apollo",
    logo: "/logos/Apollo.svg",
    industry: "Sales intel",
    result: "Lead quality score improved 35%",
    cta: "site",
    href: "#",
  },
  {
    company: "Framer",
    logo: "/logos/Framer.svg",
    industry: "Web design",
    result: "From cold list to warm pipeline in days",
    cta: "story",
    href: "#",
  },
  {
    company: "Descript",
    logo: "/logos/descript.svg",
    industry: "Media",
    result: "Follow-up reply rate up 28%",
    cta: "video",
    href: "#",
  },
  {
    company: "Blacksmith",
    logo: "/logos/blacksmith.svg",
    industry: "Developer tools",
    result: "Enterprise deals closed 2× faster",
    cta: "site",
    href: "#",
  },
  {
    company: "Paper",
    logo: "/logos/Paper.svg",
    industry: "Fintech",
    result: "Replaced three tools with one workflow",
    cta: "story",
    href: "#",
  },
  {
    company: "Jitter",
    logo: "/logos/Jitter.svg",
    industry: "Motion",
    result: "Outbound volume up without adding headcount",
    cta: "video",
    href: "#",
  },
  {
    company: "Wisprflow",
    logo: "/logos/wisprflow.svg",
    industry: "AI",
    result: "ICP-matched leads every Monday morning",
    cta: "site",
    href: "#",
  },
];

const ctaConfig: Record<
  CtaType,
  { label: string; icon: typeof BookOpenIcon }
> = {
  story: { label: "Read Story", icon: BookOpenIcon },
  video: { label: "Watch Video", icon: PlayIcon },
  site: { label: "Visit Site", icon: ExternalLinkIcon },
};

function CustomersPage() {
  return (
    <Section>
      <SectionContent className="flex flex-col gap-12 px-0 pb-0">
        <div className="px-6">
          <h1 className="mb-1 text-2xl font-medium tracking-normal text-pretty text-foreground sm:text-3xl">
            Customers who grow with Lenis
          </h1>
          <p className="text-muted-foreground text-xl max-w-2xl">
            Sales teams at fast-growing companies use Lenis to find better leads
            and close with confidence.
          </p>
        </div>

        <div className="bg-border grid gap-px border-t sm:grid-cols-2 lg:grid-cols-3">
          {customers.map((customer) => {
            const cta = ctaConfig[customer.cta];
            const Icon = cta.icon;

            return (
              <article
                key={customer.company}
                className="bg-background flex flex-col gap-6 p-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <img
                    src={customer.logo}
                    alt={customer.company}
                    className="h-6 w-auto max-w-28 object-contain opacity-80 grayscale"
                  />
                  <span className="text-xs text-muted-foreground">
                    {customer.industry}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-2">
                  <h2 className="text-lg font-medium text-foreground">
                    {customer.company}
                  </h2>
                  <p className="text-muted-foreground text-base leading-relaxed">
                    {customer.result}
                  </p>
                </div>
                <a
                  href={customer.href}
                  className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-foreground transition-opacity hover:opacity-70"
                >
                  <Icon className="size-3.5" />
                  {cta.label}
                  <ArrowRightIcon className="size-3.5" />
                </a>
              </article>
            );
          })}
        </div>

        <div className="flex flex-col items-center gap-4 border-t px-6 py-16 text-center">
          <h2 className="text-xl font-medium text-foreground sm:text-2xl">
            Ready to join them?
          </h2>
          <p className="text-muted-foreground max-w-md">
            Start finding qualified leads in minutes, or talk to us about your
            team.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button nativeButton={false} render={<Link to="/pricing" />}>
              View pricing
            </Button>
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link to="/contact" />}
            >
              Contact sales
            </Button>
          </div>
        </div>
      </SectionContent>
    </Section>
  );
}
