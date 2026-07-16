import type { ProductPageContent } from "@/components/product-page";

export const leadGenerationProduct: ProductPageContent = {
  label: "Lead generation",
  title: "Find leads that are interested in your product.",
  description:
    "Describe your ICP once and Lenis finds, qualifies, and ranks prospects that actually fit, so your team starts every week with conversations worth having.",
  modules: [
    {
      title: "From prompt to pipeline in minutes.",
      description:
        "Natural-language search turns your ideal customer profile into a living list of ready-to-reach leads, scored for fit and intent.",
      hero: true,
      features: [
        {
          title: "Meet your best leads from day one",
          description:
            "Lenis automatically finds prospects that match your ICP, so you can start selling without building lists by hand.",
          wide: true,
        },
        {
          title: "AI qualification that stays precise",
          description:
            "Every lead is scored against your criteria (company size, role, industry, and signals), so low-fit noise never reaches the queue.",
        },
        {
          title: "Enrichment built into the search",
          description:
            "Contact details, company context, and recent activity arrive with the lead, ready for outreach without a second tool.",
        },
      ],
    },
    {
      title: "Keep your ICP sharp as the market moves.",
      description:
        "Refine prompts, save playbooks, and reuse winning searches across the team so prospecting stays consistent at scale.",
      features: [
        {
          title: "Saved searches and alerts",
          description:
            "Lock in your best prompts and get notified when new matching leads appear, without re-running the same query every Monday.",
        },
        {
          title: "Team-wide ICP playbooks",
          description:
            "Share proven customer profiles across SDRs and AEs so everyone hunts the same high-value accounts.",
        },
      ],
    },
  ],
};

export const automationProduct: ProductPageContent = {
  label: "Automation",
  title: "Automate outreach that never drops the ball.",
  description:
    "Set triggers once, then let Lenis handle email follow-ups and LinkedIn DM replies, so every conversation stays warm without you living in your inbox.",
  modules: [
    {
      title: "Sequences that respond to real signals.",
      description:
        "Kick off and adapt outreach from opens, replies, and custom events, then keep nudging until a lead engages or you step in.",
      hero: true,
      features: [
        {
          title: "Triggers and email follow-ups on autopilot",
          description:
            "Build sequences that start from the right moment and keep timing follow-ups until the conversation moves forward.",
          wide: true,
        },
        {
          title: "Branching that feels human",
          description:
            "Route replies, no-shows, and positive signals into the next best step, without rebuilding the playbook for every edge case.",
        },
        {
          title: "Guardrails for brand and compliance",
          description:
            "Approve templates, set send windows, and keep messaging on-brand while automation does the repetitive work.",
        },
      ],
    },
    {
      title: "Meet prospects where they already reply.",
      description:
        "Email and LinkedIn stay in one motion, so inbound DMs and outbound threads don’t live in separate silos.",
      features: [
        {
          title: "Auto-respond in LinkedIn DMs",
          description:
            "Answer inbound LinkedIn messages with context-aware drafts, then hand off when a conversation turns into a real opportunity.",
        },
        {
          title: "Unified conversation timeline",
          description:
            "See every touch across channels in one place so reps never lose the thread between email and LinkedIn.",
        },
      ],
    },
  ],
};

export const meetingsProduct: ProductPageContent = {
  label: "Meetings",
  title: "Walk into every meeting prepared, and leave with notes taken.",
  description:
    "Schedule calls that sync with your calendar, pull client context into one place before you join, and let AI capture the conversation so nothing slips through.",
  modules: [
    {
      title: "Booking that stays in sync with your calendar.",
      description:
        "Offer times that respect your availability, book from Lenis, and keep Google and Outlook updated without double-bookings.",
      hero: true,
      features: [
        {
          title: "Schedule meetings that sync with your calendar",
          description:
            "Book from Lenis and keep everything aligned with your calendar, with no back-and-forth over availability.",
          wide: true,
        },
        {
          title: "Smart availability links",
          description:
            "Share booking links that already know your working hours, buffers, and meeting types.",
        },
        {
          title: "Reminders that reduce no-shows",
          description:
            "Automatic nudges keep prospects on the calendar and give reps a clean slate of confirmed calls.",
        },
      ],
    },
    {
      title: "Context in, notes out, without the busywork.",
      description:
        "Prepare from one brief, stay present on the call, and leave with action items already captured.",
      features: [
        {
          title: "All client context in one place",
          description:
            "Pull emails, notes, and deal history into a single brief so you can prepare without hunting across tools.",
        },
        {
          title: "AI note-taking in every call",
          description:
            "Lenis captures key points, action items, and next steps, so you stay present and still leave with a clear record.",
        },
      ],
    },
  ],
};
