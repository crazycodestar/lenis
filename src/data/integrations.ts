export type Integration = {
  name: string;
  author: string;
  description: string;
  logo: string;
  href: string;
};

export type IntegrationCategory = {
  id: string;
  label: string;
  description: string;
  integrations: Integration[];
};

export const integrationCategories: IntegrationCategory[] = [
  {
    id: "essentials",
    label: "Essentials",
    description: "Core tools every sales team connects first.",
    integrations: [
      {
        name: "Slack",
        author: "Lenis",
        description:
          "Get lead alerts, meeting reminders, and deal updates in the channels your team already lives in.",
        logo: "/logos/granola.svg",
        href: "#",
      },
      {
        name: "Gmail",
        author: "Lenis",
        description:
          "Sync outbound sequences and replies so every email thread stays attached to the right lead.",
        logo: "/logos/clerk.svg",
        href: "#",
      },
      {
        name: "Google Calendar",
        author: "Lenis",
        description:
          "Book meetings from Lenis and keep availability, buffers, and confirmed calls in sync.",
        logo: "/logos/linear.svg",
        href: "#",
      },
      {
        name: "LinkedIn",
        author: "Lenis",
        description:
          "Run LinkedIn DM assist and keep social conversations on the same timeline as email.",
        logo: "/logos/Attio.svg",
        href: "#",
      },
    ],
  },
  {
    id: "crm",
    label: "CRM & pipeline",
    description: "Keep ownership, stages, and enrichment flowing both ways.",
    integrations: [
      {
        name: "Attio",
        author: "Lenis",
        description:
          "Push qualified leads into Attio with enrichment and sync stage changes back into Lenis.",
        logo: "/logos/Attio.svg",
        href: "#",
      },
      {
        name: "Apollo",
        author: "Lenis",
        description:
          "Combine Apollo lists with Lenis AI scoring so reps work the highest-fit accounts first.",
        logo: "/logos/Apollo.svg",
        href: "#",
      },
      {
        name: "HubSpot",
        author: "Lenis",
        description:
          "Two-way sync for contacts, companies, and deal stages without spreadsheet exports.",
        logo: "/logos/Paper.svg",
        href: "#",
      },
      {
        name: "Salesforce",
        author: "Lenis",
        description:
          "Map Lenis leads to Salesforce objects and keep enterprise pipelines accurate.",
        logo: "/logos/blacksmith.svg",
        href: "#",
      },
    ],
  },
  {
    id: "productivity",
    label: "Productivity",
    description: "Notes, docs, and meeting tools that round out the workflow.",
    integrations: [
      {
        name: "Granola",
        author: "Lenis",
        description:
          "Pull meeting notes into Lenis briefs so every follow-up starts from the last conversation.",
        logo: "/logos/granola.svg",
        href: "#",
      },
      {
        name: "Notion",
        author: "Lenis",
        description:
          "Publish playbooks and ICP docs your team can reference while prospecting.",
        logo: "/logos/obvious.svg",
        href: "#",
      },
      {
        name: "Descript",
        author: "Lenis",
        description:
          "Attach call recordings and transcripts to the lead record after every meeting.",
        logo: "/logos/descript.svg",
        href: "#",
      },
      {
        name: "Wispr Flow",
        author: "Lenis",
        description:
          "Turn voice notes into structured next steps that land back on the opportunity.",
        logo: "/logos/wisprflow.svg",
        href: "#",
      },
    ],
  },
  {
    id: "design",
    label: "Design & product",
    description: "For teams selling into product and design orgs.",
    integrations: [
      {
        name: "Figma",
        author: "Lenis",
        description:
          "Reference design-system and product signals when qualifying product-led accounts.",
        logo: "/logos/Figma.svg",
        href: "#",
      },
      {
        name: "Framer",
        author: "Lenis",
        description:
          "Spot companies shipping marketing sites and product pages that match your ICP.",
        logo: "/logos/Framer.svg",
        href: "#",
      },
      {
        name: "Jitter",
        author: "Lenis",
        description:
          "Capture creative-tool usage as a signal when scoring design-forward buyers.",
        logo: "/logos/Jitter.svg",
        href: "#",
      },
      {
        name: "Linear",
        author: "Lenis",
        description:
          "Connect product issue context when selling into engineering-led organizations.",
        logo: "/logos/linear.svg",
        href: "#",
      },
    ],
  },
  {
    id: "research",
    label: "Research & insights",
    description: "Enrichment and feedback sources that sharpen targeting.",
    integrations: [
      {
        name: "UserTesting",
        author: "Lenis",
        description:
          "Use research signals to prioritize accounts already evaluating tools like yours.",
        logo: "/logos/user-testing.svg",
        href: "#",
      },
      {
        name: "Listen",
        author: "Lenis",
        description:
          "Feed customer language into ICP prompts so lead search matches how buyers talk.",
        logo: "/logos/listen.svg",
        href: "#",
      },
      {
        name: "Higgsfield",
        author: "Lenis",
        description:
          "Layer AI-generated creative insights into outbound messaging experiments.",
        logo: "/logos/higgsfield.svg",
        href: "#",
      },
      {
        name: "Clerk",
        author: "Lenis",
        description:
          "Identify product-led teams by auth stack when building developer-focused lists.",
        logo: "/logos/clerk.svg",
        href: "#",
      },
    ],
  },
];
