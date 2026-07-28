import {
  ChevronDownIcon,
  ClockIcon,
  DollarSignIcon,
  GlobeIcon,
  HeartIcon,
  LayoutGridIcon,
  PlusIcon,
  RefreshCwIcon,
  UserIcon,
  XIcon,
} from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

const appliedFilters = [
  {
    label: "ICP Fit",
    value: "Excellent",
    icon: HeartIcon,
  },
  {
    label: "Estimated ARR",
    value: "$100M+",
    icon: DollarSignIcon,
  },
  {
    label: "Agent",
    value: "Samson Emberson",
    icon: UserIcon,
  },
] as const;

export type LeadAgent = {
  name: string;
  avatar: string;
};

export type LeadStatus = "New" | "Contacted" | "Qualified" | "Proposal";

export type LeadRow = {
  company: string;
  domain: string;
  agent: LeadAgent;
  icpFit: IcpFit;
  estimatedArr: string;
  status: LeadStatus;
  lastContacted: string;
};

const leadRows: LeadRow[] = [
  {
    company: "Vercel",
    domain: "vercel.com",
    agent: {
      name: "Samson Emberson",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face",
    },
    icpFit: "Excellent",
    estimatedArr: "$100M-$250M",
    status: "Qualified",
    lastContacted: "2h ago",
  },
  {
    company: "Cursor",
    domain: "cursor.com",
    agent: {
      name: "Priya Shah",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop&crop=face",
    },
    icpFit: "Excellent",
    estimatedArr: "$500M-$1B",
    status: "Proposal",
    lastContacted: "1d ago",
  },
  {
    company: "GitHub",
    domain: "github.com",
    agent: {
      name: "Marcus Hale",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face",
    },
    icpFit: "Low",
    estimatedArr: "$1B-$10B",
    status: "Contacted",
    lastContacted: "5d ago",
  },
  {
    company: "Stripe",
    domain: "stripe.com",
    agent: {
      name: "Sofia Reyes",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face",
    },
    icpFit: "Low",
    estimatedArr: "$1B-$10B",
    status: "New",
    lastContacted: "12h ago",
  },
  {
    company: "Figma",
    domain: "figma.com",
    agent: {
      name: "Jordan Lee",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64&h=64&fit=crop&crop=face",
    },
    icpFit: "Good",
    estimatedArr: "$500M-$1B",
    status: "Qualified",
    lastContacted: "3d ago",
  },
  {
    company: "Intercom",
    domain: "intercom.com",
    agent: {
      name: "Amina Okonkwo",
      avatar:
        "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=64&h=64&fit=crop&crop=face",
    },
    icpFit: "Medium",
    estimatedArr: "$250M-$500M",
    status: "Contacted",
    lastContacted: "6h ago",
  },
  {
    company: "Elevenlabs",
    domain: "elevenlabs.io",
    agent: {
      name: "Ethan Brooks",
      avatar:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=64&h=64&fit=crop&crop=face",
    },
    icpFit: "Excellent",
    estimatedArr: "$150M-$250M",
    status: "New",
    lastContacted: "4d ago",
  },
  {
    company: "Notion",
    domain: "notion.so",
    agent: {
      name: "Lena Park",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=64&h=64&fit=crop&crop=face",
    },
    icpFit: "Good",
    estimatedArr: "$250M-$500M",
    status: "Proposal",
    lastContacted: "1w ago",
  },
  {
    company: "Slack",
    domain: "slack.com",
    agent: {
      name: "Noah Patel",
      avatar:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=64&h=64&fit=crop&crop=face",
    },
    icpFit: "Low",
    estimatedArr: "$1B-$10B",
    status: "Contacted",
    lastContacted: "8h ago",
  },
  {
    company: "Sierra",
    domain: "sierra.ai",
    agent: {
      name: "Chloe Nguyen",
      avatar:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=64&h=64&fit=crop&crop=face",
    },
    icpFit: "Excellent",
    estimatedArr: "$100M-$250M",
    status: "Qualified",
    lastContacted: "2d ago",
  },
  {
    company: "Retool",
    domain: "retool.com",
    agent: {
      name: "Cole Winters",
      avatar:
        "https://images.unsplash.com/photo-1463453091185-61582044d556?w=64&h=64&fit=crop&crop=face",
    },
    icpFit: "Excellent",
    estimatedArr: "$50M-$100M",
    status: "New",
    lastContacted: "3h ago",
  },
];

function getDelay(row: number, column: number, c: number) {
  return (row + column) * 0.05 + c;
}

export function LeadDataTable() {
  return (
    <div className="relative -mr-3 pl-12 pt-12 mask-[linear-gradient(to_bottom,black,black_65%,transparent_100%)]">
      <div className="absolute inset-0 -z-10 h-full w-full bg-transparent bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_14px]" />
      <div className="p-1.5 rounded-lg bg-background border border-muted-foreground/20">
        <div className="overflow-hidden border border-muted-foreground/20 rounded-md">
          <DataTable />
        </div>
      </div>
    </div>
  );
}

function DataTable() {
  const c = 0.2;
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.4, once: true });

  return (
    <div
      ref={containerRef}
      className="flex h-full min-w-0 flex-col bg-background text-sm text-foreground"
    >
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border/70 pl-2 pr-2.5 py-1.5">
        <div className="flex items-center gap-2">
          <motion.div
            variants={{
              initial: { opacity: 0 },
              animate: { opacity: 1, transition: { delay: c } },
            }}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
            className="inline-flex items-center gap-1.5 rounded-md"
          >
            <LayoutGridIcon className="size-3.5 text-emerald-600" />
            <span>Top companies</span>
            <ChevronDownIcon className="size-3 text-muted-foreground" />
          </motion.div>
        </div>
      </div>

      <motion.div
        variants={{
          initial: { opacity: 0 },
          animate: { opacity: 1, transition: { delay: c + 0.08 } },
        }}
        initial="initial"
        animate={isInView ? "animate" : "initial"}
        className="flex shrink-0 items-center gap-2 overflow-x-auto border-b border-border/70 px-2.5 py-2"
        style={{ willChange: "opacity" }}
      >
        <span className="shrink-0 text-xs text-muted-foreground">Filters</span>
        <div className="flex items-center gap-1.5">
          {appliedFilters.map((filter) => (
            <span
              key={`${filter.label}-${filter.value}`}
              className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border/70 bg-muted/70 px-1.5 py-0.5 text-xs font-medium leading-none text-muted-foreground"
            >
              <filter.icon className="size-3 shrink-0" />
              <span className="opacity-70">{filter.label}</span>
              <span>{filter.value}</span>
              <XIcon className="size-3 shrink-0 opacity-60" />
            </span>
          ))}
        </div>
        <span className="ml-auto shrink-0 text-xs text-muted-foreground">
          Clear all
        </span>
      </motion.div>

      <div className="min-h-0 flex-1 overflow-hidden">
        <motion.table
          className="w-max min-w-full border-collapse text-left"
          initial="initial"
          animate={isInView ? "animate" : "initial"}
          variants={{
            initial: { ["--table-reveal" as string]: 0 },
            animate: { ["--table-reveal" as string]: 1.45 },
          }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1], delay: c }}
          style={
            {
              "--table-reveal": 0,
              maskImage:
                "linear-gradient(to bottom right, #000 0%, #000 calc(var(--table-reveal) * 100% - 12%), transparent calc(var(--table-reveal) * 100% + 8%))",
              WebkitMaskImage:
                "linear-gradient(to bottom right, #000 0%, #000 calc(var(--table-reveal) * 100% - 12%), transparent calc(var(--table-reveal) * 100% + 8%))",
            } as CSSProperties
          }
        >
          <thead className="sticky top-0 z-10 text-muted-foreground">
            <tr className="border-b border-border/70">
              <th className="min-w-36 border-r border-border/60 px-2 py-1.5 font-normal">
                <motion.span
                  variants={{
                    initial: { opacity: 0 },
                    animate: {
                      opacity: 1,
                      transition: { delay: getDelay(0, 0, c) },
                    },
                  }}
                  initial="initial"
                  animate={isInView ? "animate" : "initial"}
                  style={{ willChange: "opacity" }}
                  className="w-full inline-flex items-center gap-1"
                >
                  <span className="mr-1.5 block size-3.5 rounded-sm border border-muted-foreground/40" />
                  Company
                  <PlusIcon className="ml-auto size-3.5" />
                </motion.span>
              </th>
              <th className="min-w-28 border-r border-border/60 px-2 py-1.5 font-normal">
                <motion.span
                  variants={{
                    initial: { opacity: 0 },
                    animate: {
                      opacity: 1,
                      transition: { delay: getDelay(0, 1, c) },
                    },
                  }}
                  initial="initial"
                  animate={isInView ? "animate" : "initial"}
                  style={{ willChange: "opacity" }}
                  className="inline-flex items-center gap-1"
                >
                  <GlobeIcon className="mr-1 size-3" />
                  Domains
                </motion.span>
              </th>
              <th className="min-w-40 border-r border-border/60 px-2 py-1.5 font-normal">
                <motion.span
                  variants={{
                    initial: { opacity: 0 },
                    animate: {
                      opacity: 1,
                      transition: { delay: getDelay(0, 2, c) },
                    },
                  }}
                  initial="initial"
                  animate={isInView ? "animate" : "initial"}
                  style={{ willChange: "opacity" }}
                  className="inline-flex items-center gap-1"
                >
                  <UserIcon className="mr-1 size-3" />
                  Agent
                </motion.span>
              </th>
              <th className="min-w-28 border-r border-border/60 px-2 py-1.5 font-normal">
                <motion.span
                  variants={{
                    initial: { opacity: 0 },
                    animate: {
                      opacity: 1,
                      transition: { delay: getDelay(0, 3, c) },
                    },
                  }}
                  initial="initial"
                  animate={isInView ? "animate" : "initial"}
                  style={{ willChange: "opacity" }}
                  className="inline-flex items-center gap-1"
                >
                  <HeartIcon className="mr-1 size-3" />
                  ICP Fit
                  <AiBadge />
                </motion.span>
              </th>
              <th className="min-w-28 border-r border-border/60 px-2 py-1.5 font-normal">
                <motion.span
                  variants={{
                    initial: { opacity: 0 },
                    animate: {
                      opacity: 1,
                      transition: { delay: getDelay(0, 4, c) },
                    },
                  }}
                  initial="initial"
                  animate={isInView ? "animate" : "initial"}
                  style={{ willChange: "opacity" }}
                  className="inline-flex items-center gap-1"
                >
                  <DollarSignIcon className="mr-1 size-3" />
                  Estimated ARR
                  <AiBadge />
                </motion.span>
              </th>
              <th className="min-w-28 border-r border-border/60 px-2 py-1.5 font-normal">
                <motion.span
                  variants={{
                    initial: { opacity: 0 },
                    animate: {
                      opacity: 1,
                      transition: { delay: getDelay(0, 5, c) },
                    },
                  }}
                  initial="initial"
                  animate={isInView ? "animate" : "initial"}
                  style={{ willChange: "opacity" }}
                  className="inline-flex items-center gap-1"
                >
                  <RefreshCwIcon className="mr-1 size-3" />
                  Status
                </motion.span>
              </th>
              <th className="min-w-28 px-2 py-1.5 font-normal">
                <motion.span
                  variants={{
                    initial: { opacity: 0 },
                    animate: {
                      opacity: 1,
                      transition: { delay: getDelay(0, 6, c) },
                    },
                  }}
                  initial="initial"
                  animate={isInView ? "animate" : "initial"}
                  style={{ willChange: "opacity" }}
                  className="inline-flex items-center gap-1"
                >
                  <ClockIcon className="mr-1 size-3" />
                  Last contacted
                </motion.span>
              </th>
            </tr>
          </thead>

          <tbody>
            {leadRows.map((row, index) => (
              <tr
                key={row.company}
                className="border-b border-border/60 last:border-b-0"
              >
                <td className="border-r border-border/60 px-2 py-1.5 align-middle">
                  <motion.span
                    variants={{
                      initial: { opacity: 0 },
                      animate: {
                        opacity: 1,
                        transition: { delay: getDelay(index + 1, 0, c) },
                      },
                    }}
                    initial="initial"
                    animate={isInView ? "animate" : "initial"}
                    style={{ willChange: "opacity" }}
                    className="inline-flex items-center gap-1.5 font-normal text-foreground"
                  >
                    <span className="mr-1.5 block size-3.5 rounded-sm border border-muted-foreground/40" />
                    <img
                      src={`https://www.google.com/s2/favicons?domain=${row.domain}&sz=64`}
                      alt=""
                      className="size-4 rounded-sm"
                    />
                    {row.company}
                  </motion.span>
                </td>
                <td className="border-r border-border/60 px-2 py-1.5 align-middle">
                  <motion.span
                    variants={{
                      initial: { opacity: 0 },
                      animate: {
                        opacity: 1,
                        transition: { delay: getDelay(index + 1, 1, c) },
                      },
                    }}
                    initial="initial"
                    animate={isInView ? "animate" : "initial"}
                    style={{ willChange: "opacity" }}
                  >
                    <Pill className="border border-sky-200 bg-sky-50 text-sky-700">
                      {row.domain}
                    </Pill>
                  </motion.span>
                </td>
                <td className="border-r border-border/60 px-2 py-1.5 align-middle">
                  <motion.span
                    variants={{
                      initial: { opacity: 0 },
                      animate: {
                        opacity: 1,
                        transition: { delay: getDelay(index + 1, 2, c) },
                      },
                    }}
                    initial="initial"
                    animate={isInView ? "animate" : "initial"}
                    style={{ willChange: "opacity" }}
                    className="inline-flex items-center gap-2"
                  >
                    <img
                      src={row.agent.avatar}
                      alt=""
                      className="size-5 rounded-full object-cover"
                    />
                    <span className="truncate text-foreground">
                      {row.agent.name}
                    </span>
                  </motion.span>
                </td>
                <td className="border-r border-border/60 px-2 py-1.5 align-middle">
                  <motion.span
                    variants={{
                      initial: { opacity: 0 },
                      animate: {
                        opacity: 1,
                        transition: { delay: getDelay(index + 1, 3, c) },
                      },
                    }}
                    initial="initial"
                    animate={isInView ? "animate" : "initial"}
                    style={{ willChange: "opacity" }}
                  >
                    <Pill
                      className={cn(
                        "font-normal text-xs rounded-full px-2",
                        icpStyles[row.icpFit],
                      )}
                    >
                      {row.icpFit}
                    </Pill>
                  </motion.span>
                </td>
                <td className="border-r border-border/60 px-2 py-1.5 align-middle">
                  <motion.span
                    variants={{
                      initial: { opacity: 0 },
                      animate: {
                        opacity: 1,
                        transition: { delay: getDelay(index + 1, 4, c) },
                      },
                    }}
                    initial="initial"
                    animate={isInView ? "animate" : "initial"}
                    style={{ willChange: "opacity" }}
                  >
                    <Pill
                      className={cn(
                        "font-normal text-xs rounded-full px-2",
                        arrStyles[row.estimatedArr] ??
                          "bg-muted text-muted-foreground",
                      )}
                    >
                      {row.estimatedArr}
                    </Pill>
                  </motion.span>
                </td>
                <td className="border-r border-border/60 px-2 py-1.5 align-middle">
                  <motion.span
                    variants={{
                      initial: { opacity: 0 },
                      animate: {
                        opacity: 1,
                        transition: { delay: getDelay(index + 1, 5, c) },
                      },
                    }}
                    initial="initial"
                    animate={isInView ? "animate" : "initial"}
                    style={{ willChange: "opacity" }}
                  >
                    <Pill
                      className={cn(
                        "font-normal text-xs rounded-full px-2",
                        statusStyles[row.status],
                      )}
                    >
                      {row.status}
                    </Pill>
                  </motion.span>
                </td>
                <td className="px-2 py-1.5 align-middle">
                  <motion.span
                    variants={{
                      initial: { opacity: 0 },
                      animate: {
                        opacity: 1,
                        transition: { delay: getDelay(index + 1, 6, c) },
                      },
                    }}
                    initial="initial"
                    animate={isInView ? "animate" : "initial"}
                    style={{ willChange: "opacity" }}
                    className="text-muted-foreground"
                  >
                    {row.lastContacted}
                  </motion.span>
                </td>
              </tr>
            ))}
          </tbody>
        </motion.table>
      </div>
    </div>
  );
}

export type IcpFit = "Excellent" | "Good" | "Medium" | "Low";

const icpStyles: Record<IcpFit, string> = {
  Excellent: "bg-violet-100 text-violet-700",
  Good: "bg-emerald-100 text-emerald-700",
  Medium: "bg-sky-100 text-sky-700",
  Low: "bg-orange-100 text-orange-700",
};

const statusStyles: Record<LeadStatus, string> = {
  New: "bg-sky-100 text-sky-700",
  Contacted: "bg-amber-100 text-amber-800",
  Qualified: "bg-violet-100 text-violet-700",
  Proposal: "bg-emerald-100 text-emerald-700",
};

const arrStyles: Record<string, string> = {
  "$100M-$250M": "bg-teal-100 text-teal-700",
  "$150M-$250M": "bg-teal-100 text-teal-700",
  "$500M-$1B": "bg-violet-100 text-violet-700",
  "$1B-$10B": "bg-emerald-100 text-emerald-700",
  "$250M-$500M": "bg-sky-100 text-sky-700",
  "$50M-$100M": "bg-amber-100 text-amber-800",
};

function AiBadge() {
  return (
    <span className="rounded px-1 py-px text-xs leading-none bg-violet-100 text-violet-600">
      AI
    </span>
  );
}

function Pill({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center gap-1 truncate rounded-md px-1.5 py-0.5 text-xs font-medium leading-none",
        className,
      )}
    >
      {children}
    </span>
  );
}
