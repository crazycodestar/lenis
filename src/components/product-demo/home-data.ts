import {
  ChartAreaIcon,
  MailIcon,
  MicIcon,
  type LucideIcon,
} from "lucide-react";

type Prompt = {
  text: string;
  icon: LucideIcon;
  color: string;
};

export const prompts: Prompt[] = [
  {
    text: "Analyze Lead conversions",
    icon: ChartAreaIcon,
    color: "bg-red-200 text-red-700 border-red-400",
  },
  {
    text: "Recap last call",
    icon: MicIcon,
    color: "bg-blue-200 text-blue-700 border-blue-400",
  },
  {
    text: "Generate a follow-up email",
    icon: MailIcon,
    color: "bg-green-200 text-green-700 border-green-400",
  },
];

export const pastMeetings = [
  {
    title: "Northwind kickoff",
    time: "9:15 - 9:45 AM",
    dot: "bg-amber-400",
  },
  {
    title: "Priya & Cole sync",
    time: "11:00 - 11:20 AM",
    dot: "bg-neutral-300",
  },
];

export const activeMeeting = {
  title: "Harbor Labs // Acme Inc.",
  time: "1:00 - 1:45 PM",
  details:
    "Discovery call to map Harbor Labs' outbound workflow and scope a pilot for Q3.",
  link: "https://meet.google.com/kqm-vldr-nex",
  participantCount: 5,
};

export const participants = [
  {
    name: "Marcus Hale",
    role: "VP Sales at Harbor Labs",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face",
  },
  {
    name: "Sofia Reyes",
    role: "Revenue Ops at Harbor Labs",
    initial: "S",
  },
];

export const generatedResponse = `I'll search for agencies that sell AI automation tools, focusing on firms offering implementation, consulting, or productized automation services, and pull a shortlist of strong-fit leads for you.`;
export const prompt = "Find me Agencies that sell AI automation tools";

export type IcpFit = "Excellent" | "Good" | "Medium" | "Low";

export type LeadRow = {
  company: string;
  domain: string;
  deals: string[];
  icpFit: IcpFit;
  estimatedArr: string;
};

export const leadRows: LeadRow[] = [
  {
    company: "Vercel",
    domain: "vercel.com",
    deals: ["Vercel", "Vercel - Expansion"],
    icpFit: "Excellent",
    estimatedArr: "$100M-$250M",
  },
  {
    company: "Cursor",
    domain: "cursor.com",
    deals: ["Cursor"],
    icpFit: "Excellent",
    estimatedArr: "$500M-$1B",
  },
  {
    company: "GitHub",
    domain: "github.com",
    deals: ["GitHub - x20 Enterprise"],
    icpFit: "Low",
    estimatedArr: "$1B-$10B",
  },
  {
    company: "Stripe",
    domain: "stripe.com",
    deals: ["Stripe"],
    icpFit: "Low",
    estimatedArr: "$1B-$10B",
  },
  {
    company: "Figma",
    domain: "figma.com",
    deals: ["Figma"],
    icpFit: "Good",
    estimatedArr: "$500M-$1B",
  },
  {
    company: "Intercom",
    domain: "intercom.com",
    deals: ["Intercom", "Intercom - Auto..."],
    icpFit: "Medium",
    estimatedArr: "$250M-$500M",
  },
  {
    company: "Elevenlabs",
    domain: "elevenlabs.io",
    deals: ["Elevenlabs"],
    icpFit: "Excellent",
    estimatedArr: "$150M-$250M",
  },
  {
    company: "Notion",
    domain: "notion.so",
    deals: ["Notion - Exec", "Notion - GT..."],
    icpFit: "Good",
    estimatedArr: "$250M-$500M",
  },
  {
    company: "Slack",
    domain: "slack.com",
    deals: ["Slack", "Slack - Expansion"],
    icpFit: "Low",
    estimatedArr: "$1B-$10B",
  },
  {
    company: "Sierra",
    domain: "sierra.ai",
    deals: ["Sierra"],
    icpFit: "Excellent",
    estimatedArr: "$100M-$250M",
  },
  {
    company: "Retool",
    domain: "retool.com",
    deals: ["Retool"],
    icpFit: "Excellent",
    estimatedArr: "$50M-$100M",
  },
];