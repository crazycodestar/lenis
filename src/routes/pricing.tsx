import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckIcon, MinusIcon } from "lucide-react";
import { Section, SectionContent } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Cta } from "@/components/cta";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/pricing")({
  component: PricingPage,
});

type BillingPeriod = "monthly" | "yearly";

const logos = [
  { company: "Granola", src: "/logos/granola.svg" },
  { company: "Attio", src: "/logos/Attio.svg" },
  { company: "Linear", src: "/logos/linear.svg" },
  { company: "Clerk", src: "/logos/clerk.svg" },
  { company: "Figma", src: "/logos/Figma.svg" },
  { company: "Apollo", src: "/logos/Apollo.svg" },
  { company: "Framer", src: "/logos/Framer.svg" },
  { company: "Descript", src: "/logos/descript.svg" },
];

const tiers = [
  {
    id: "free",
    name: "Free",
    description: "For individuals exploring AI prospecting.",
    price: { monthly: 0, yearly: 0 },
    priceLabel: { monthly: "$0", yearly: "$0" },
    period: "forever",
    features: [
      "50 AI lead searches / month",
      "Basic ICP matching",
      "Email outreach drafts",
      "1 workspace seat",
      "Community support",
    ],
    cta: "Get started",
    href: "#",
    hasBillingToggle: false,
  },
  {
    id: "pro",
    name: "Pro",
    description: "For growing sales teams that need automation.",
    price: { monthly: 25, yearly: 20 },
    priceLabel: { monthly: "$25", yearly: "$20" },
    period: "per user / month",
    badge: "7-day free trial",
    features: [
      "Unlimited AI lead searches",
      "Advanced scoring & enrichment",
      "Email + LinkedIn sequences",
      "Meeting scheduling",
      "50+ integrations",
      "Priority support",
    ],
    cta: "Start free trial",
    href: "#",
    hasBillingToggle: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "For large orgs that need security and scale.",
    price: null,
    priceLabel: { monthly: "Custom", yearly: "Custom" },
    period: "tailored to your team",
    features: [
      "Everything in Pro",
      "SSO & advanced permissions",
      "Custom integrations & SLAs",
      "Dedicated success manager",
      "Onboarding & training",
      "Audit logs & compliance",
    ],
    cta: "Contact sales",
    href: "/contact",
    hasBillingToggle: false,
  },
] as const;

type CellValue = boolean | string;

const comparisonSections: {
  title: string;
  rows: { name: string; values: [CellValue, CellValue, CellValue] }[];
}[] = [
  {
    title: "General",
    rows: [
      { name: "Workspace seats", values: ["1", "Unlimited", "Unlimited"] },
      { name: "AI lead searches", values: ["50 / month", "Unlimited", "Unlimited"] },
      { name: "ICP matching", values: ["Basic", "Advanced", "Advanced"] },
      { name: "Support", values: ["Community", "Priority", "Dedicated"] },
    ],
  },
  {
    title: "Outreach",
    rows: [
      { name: "Email drafts", values: [true, true, true] },
      { name: "Email sequences", values: [false, true, true] },
      { name: "LinkedIn DM assist", values: [false, true, true] },
      { name: "Meeting scheduling", values: [false, true, true] },
      { name: "Autopilot follow-ups", values: [false, true, true] },
    ],
  },
  {
    title: "Platform",
    rows: [
      { name: "Integrations", values: ["Core", "50+", "Custom"] },
      { name: "CRM sync", values: [false, true, true] },
      { name: "API access", values: [false, true, true] },
      { name: "Audit logs", values: [false, false, true] },
    ],
  },
  {
    title: "Security & admin",
    rows: [
      { name: "Role-based access", values: [false, true, true] },
      { name: "SSO (SAML / OIDC)", values: [false, false, true] },
      { name: "SOC 2 & GDPR", values: [false, true, true] },
      { name: "Custom SLAs", values: [false, false, true] },
      { name: "Dedicated success manager", values: [false, false, true] },
    ],
  },
];

function ComparisonCell({ value }: { value: CellValue }) {
  if (typeof value === "string") {
    return <span className="text-sm text-foreground">{value}</span>;
  }

  if (value) {
    return <CheckIcon className="size-4 text-foreground" aria-label="Included" />;
  }

  return (
    <MinusIcon
      className="size-4 text-muted-foreground/50"
      aria-label="Not included"
    />
  );
}

function PricingPage() {
  const [billing, setBilling] = useState<BillingPeriod>("monthly");

  return (
    <>
      <Section>
        <SectionContent className="flex flex-col gap-10 px-0 pb-0">
          <h1 className="px-6 text-3xl font-medium tracking-normal text-foreground sm:text-4xl">
            Pricing
          </h1>

          <div className="grid gap-4 px-6 sm:grid-cols-3">
            {tiers.map((tier) => (
              <div
                key={tier.id}
                className="flex flex-col rounded-xl border bg-background p-6"
              >
                <div className="mb-6 flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-medium text-foreground">
                      {tier.name}
                    </h2>
                    {"badge" in tier && tier.badge && (
                      <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                        {tier.badge}
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-medium tracking-tight text-foreground">
                      {tier.priceLabel[billing]}
                    </span>
                    {tier.price !== null && (
                      <span className="text-sm text-muted-foreground">
                        {billing === "yearly" ? "/ mo" : ""}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{tier.period}</p>
                </div>

                {tier.hasBillingToggle ? (
                  <div className="mb-6 flex w-fit items-center rounded-lg border bg-muted/40 p-0.5">
                    <button
                      type="button"
                      onClick={() => setBilling("monthly")}
                      className={cn(
                        "rounded-md px-3 py-1 text-xs font-medium transition-colors",
                        billing === "monthly"
                          ? "bg-background text-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      Monthly
                    </button>
                    <button
                      type="button"
                      onClick={() => setBilling("yearly")}
                      className={cn(
                        "rounded-md px-3 py-1 text-xs font-medium transition-colors",
                        billing === "yearly"
                          ? "bg-background text-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      Yearly
                    </button>
                  </div>
                ) : (
                  <p className="mb-6 text-sm text-muted-foreground">
                    {tier.description}
                  </p>
                )}

                <ul className="mb-8 flex flex-1 flex-col gap-2.5">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-foreground"
                    >
                      <CheckIcon className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {tier.href === "/contact" ? (
                  <Button
                    className="mt-auto w-full"
                    variant="outline"
                    nativeButton={false}
                    render={<Link to="/contact" />}
                  >
                    {tier.cta}
                  </Button>
                ) : (
                  <Button
                    className="mt-auto w-full"
                    variant={tier.id === "pro" ? "default" : "outline"}
                    render={<a href={tier.href} />}
                  >
                    {tier.cta}
                  </Button>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center gap-8 border-t px-6 py-16">
            <p className="text-sm text-muted-foreground">
              Teams of all sizes use Lenis
            </p>
            <div className="grid w-full max-w-4xl grid-cols-2 items-center justify-items-center gap-x-8 gap-y-6 sm:grid-cols-4 lg:grid-cols-8">
              {logos.map((logo) => (
                <img
                  key={logo.company}
                  src={logo.src}
                  alt={logo.company}
                  className="h-5 w-full max-w-20 object-contain opacity-60 grayscale"
                />
              ))}
            </div>
          </div>
        </SectionContent>
      </Section>

      <Section>
        <SectionContent className="overflow-x-auto px-0 py-0">
          <div className="min-w-[720px]">
            <div className="grid grid-cols-[1.4fr_repeat(3,1fr)] border-b px-6 py-4">
              <span className="text-sm font-medium text-foreground">
                Features
              </span>
              {tiers.map((tier) => (
                <span
                  key={tier.id}
                  className="text-center text-sm font-medium text-foreground"
                >
                  {tier.name}
                </span>
              ))}
            </div>

            {comparisonSections.map((section) => (
              <div key={section.title}>
                <div className="grid grid-cols-[1.4fr_repeat(3,1fr)] border-b bg-muted/30 px-6 py-3">
                  <span className="text-sm font-medium text-foreground">
                    {section.title}
                  </span>
                  <span />
                  <span />
                  <span />
                </div>
                {section.rows.map((row) => (
                  <div
                    key={row.name}
                    className="grid grid-cols-[1.4fr_repeat(3,1fr)] items-center border-b px-6 py-3.5"
                  >
                    <span className="text-sm text-muted-foreground">
                      {row.name}
                    </span>
                    {row.values.map((value, index) => (
                      <div
                        key={`${row.name}-${tiers[index].id}`}
                        className="flex justify-center"
                      >
                        <ComparisonCell value={value} />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ))}

            <div className="grid grid-cols-[1.4fr_repeat(3,1fr)] items-center gap-3 px-6 py-6">
              <span />
              {tiers.map((tier) =>
                tier.href === "/contact" ? (
                  <Button
                    key={tier.id}
                    className="w-full"
                    variant="outline"
                    nativeButton={false}
                    render={<Link to="/contact" />}
                  >
                    {tier.cta}
                  </Button>
                ) : (
                  <Button
                    key={tier.id}
                    className="w-full"
                    variant={tier.id === "pro" ? "default" : "outline"}
                    render={<a href={tier.href} />}
                  >
                    {tier.cta}
                  </Button>
                ),
              )}
            </div>
          </div>
        </SectionContent>
      </Section>

      <Cta />
    </>
  );
}
