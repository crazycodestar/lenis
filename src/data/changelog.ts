export type ChangelogBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; code: string; language?: string };

export type ChangelogEntry = {
  title: string;
  description: string;
  date: string;
  dateLabel: string;
  shortDate: string;
  category: string;
  href: string;
  author: {
    name: string;
    initials: string;
  };
  body: ChangelogBlock[];
};

export const changelogEntries: ChangelogEntry[] = [
  {
    title: "AI lead scoring v2",
    description:
      "Richer ICP matching with intent signals so your team starts every week with the highest-fit prospects.",
    date: "2026-06-30",
    dateLabel: "Jun 30, 2026",
    shortDate: "Jun 30",
    category: "Product",
    href: "#ai-lead-scoring-v2",
    author: { name: "Maya Chen", initials: "MC" },
    body: [
      {
        type: "paragraph",
        text: "Lead scoring now weighs intent signals alongside ICP fit, so your team starts every week with the highest-fit prospects instead of noisy lists.",
      },
      {
        type: "heading",
        text: "What’s new",
      },
      {
        type: "list",
        items: [
          "Multi-signal scoring across role, company size, and recent activity",
          "Saved search alerts when new matching leads appear",
          "Clearer score explanations in the lead detail panel",
        ],
      },
      {
        type: "paragraph",
        text: "Existing saved searches keep working. Open any search and toggle “Intent scoring” to try the new model.",
      },
    ],
  },
  {
    title: "Autopilot follow-ups",
    description:
      "Trigger email and LinkedIn sequences from opens, replies, or custom events, and keep conversations warm.",
    date: "2026-06-17",
    dateLabel: "Jun 17, 2026",
    shortDate: "Jun 17",
    category: "Automation",
    href: "#autopilot-follow-ups",
    author: { name: "Jordan Hale", initials: "JH" },
    body: [
      {
        type: "paragraph",
        text: "Sequences can now branch from opens, replies, and custom events, then keep nudging until a lead engages or you step in.",
      },
      {
        type: "heading",
        text: "Trigger options",
      },
      {
        type: "list",
        items: [
          "Email opened or link clicked",
          "Reply received (positive, neutral, or any)",
          "Custom webhook events from your CRM",
        ],
      },
      {
        type: "code",
        language: "ts",
        code: `await lenis.sequences.trigger({
  leadId: "lead_123",
  event: "email.opened",
})`,
      },
    ],
  },
  {
    title: "Meeting briefs",
    description:
      "Auto-generated context before every call so reps walk in knowing the account, the thread, and next steps.",
    date: "2026-06-10",
    dateLabel: "Jun 10, 2026",
    shortDate: "Jun 10",
    category: "Meetings",
    href: "#meeting-briefs",
    author: { name: "Sam Okonkwo", initials: "SO" },
    body: [
      {
        type: "paragraph",
        text: "Before every booked call, Lenis assembles a brief with recent emails, deal notes, and suggested talking points, so prep takes minutes, not tabs.",
      },
      {
        type: "list",
        items: [
          "Pulls context from email, CRM sync, and prior meetings",
          "Highlights open action items from the last conversation",
          "Shares into Slack or email when the invite is accepted",
        ],
      },
    ],
  },
  {
    title: "Workspace SSO",
    description:
      "Connect Okta, Azure AD, and Google Workspace so enterprise teams sign in the way IT already trusts.",
    date: "2026-06-03",
    dateLabel: "Jun 3, 2026",
    shortDate: "Jun 3",
    category: "Security",
    href: "#workspace-sso",
    author: { name: "Maya Chen", initials: "MC" },
    body: [
      {
        type: "paragraph",
        text: "Enterprise workspaces can now enforce SSO with Okta, Azure AD, and Google Workspace. Admins configure a connection once and require it for every seat.",
      },
      {
        type: "heading",
        text: "Supported providers",
      },
      {
        type: "list",
        items: [
          "SAML 2.0 (Okta, Azure AD, OneLogin)",
          "OIDC with Google Workspace",
          "Just-in-time provisioning for new users",
        ],
      },
      {
        type: "paragraph",
        text: "Set this up under Settings → Security → SSO. Contact sales if you need SCIM provisioning.",
      },
    ],
  },
  {
    title: "CRM sync improvements",
    description:
      "Two-way sync with HubSpot and Salesforce that keeps ownership, stages, and custom fields in lockstep.",
    date: "2026-05-20",
    dateLabel: "May 20, 2026",
    shortDate: "May 20",
    category: "Integrations",
    href: "#crm-sync-improvements",
    author: { name: "Jordan Hale", initials: "JH" },
    body: [
      {
        type: "paragraph",
        text: "HubSpot and Salesforce sync is faster and more reliable, with better mapping for ownership, stages, and custom fields.",
      },
      {
        type: "list",
        items: [
          "Field-level conflict resolution when both sides change",
          "Sync status and last-error details on each lead",
          "Optional write-back for sequence activity",
        ],
      },
    ],
  },
  {
    title: "LinkedIn DM assist",
    description:
      "Context-aware reply drafts for inbound LinkedIn messages, with a clean handoff when a lead turns hot.",
    date: "2026-05-06",
    dateLabel: "May 6, 2026",
    shortDate: "May 6",
    category: "Outreach",
    href: "#linkedin-dm-assist",
    author: { name: "Sam Okonkwo", initials: "SO" },
    body: [
      {
        type: "paragraph",
        text: "Inbound LinkedIn messages can now get context-aware draft replies, with a one-click handoff when the conversation turns into a real opportunity.",
      },
      {
        type: "list",
        items: [
          "Drafts grounded in the lead’s ICP match and prior email thread",
          "Tone controls for casual vs. formal replies",
          "Auto-create a Lenis opportunity on positive intent",
        ],
      },
    ],
  },
];
