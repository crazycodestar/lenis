export type BlogPost = {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  href: string;
};

export const blogPosts: BlogPost[] = [
  {
    title: "From prompt to pipeline: how AI finds your best leads",
    excerpt:
      "A look at how natural-language ICP descriptions turn into ranked, ready-to-reach prospect lists.",
    category: "Product",
    date: "Jun 12, 2026",
    href: "#",
  },
  {
    title: "Why follow-up automation beats more cold emails",
    excerpt:
      "Timing and context close more deals than volume. Here's how teams keep every conversation warm.",
    category: "Playbooks",
    date: "May 28, 2026",
    href: "#",
  },
  {
    title: "Building a sales stack that talks to itself",
    excerpt:
      "Connect CRM, LinkedIn, and outreach tools so data flows, and reps stop copying between tabs.",
    category: "Integrations",
    date: "May 4, 2026",
    href: "#",
  },
  {
    title: "How top SDRs qualify leads in under two minutes",
    excerpt:
      "A practical checklist for scoring fit, intent, and timing before you ever hit send.",
    category: "Playbooks",
    date: "Apr 18, 2026",
    href: "#",
  },
  {
    title: "LinkedIn DMs that book meetings (without sounding robotic)",
    excerpt:
      "Templates and AI-assisted replies that stay human, and get more first conversations on the calendar.",
    category: "Outreach",
    date: "Apr 2, 2026",
    href: "#",
  },
  {
    title: "What changed when we replaced our lead list vendor",
    excerpt:
      "One team's move from static CSVs to on-demand ICP matching, and the pipeline metrics that followed.",
    category: "Customers",
    date: "Mar 21, 2026",
    href: "#",
  },
  {
    title: "Security basics for AI sales tools",
    excerpt:
      "What to ask vendors about data retention, access controls, and how prompts touch your CRM.",
    category: "Security",
    date: "Mar 5, 2026",
    href: "#",
  },
  {
    title: "A simple weekly rhythm for AI-assisted prospecting",
    excerpt:
      "Monday search, midweek outreach, Friday review: how teams keep momentum without burning out.",
    category: "Playbooks",
    date: "Feb 14, 2026",
    href: "#",
  },
  {
    title: "Enterprise rollout: getting buy-in for a new sales OS",
    excerpt:
      "Change-management tips from RevOps leads who introduced Lenis across multi-region teams.",
    category: "Enterprise",
    date: "Jan 29, 2026",
    href: "#",
  },
];
