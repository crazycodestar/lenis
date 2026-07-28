import { LeadCard, type Profile } from "./lead-card";
import { motion, useInView } from "motion/react";
import { useRef, type CSSProperties } from "react";

const newLeads: Profile[] = [
  {
    name: "Samson Emberson",
    company: "Vercel",
    domain: "vercel.com",
    email: "samson@vercel.com",
    title: "Lead Sales Executive",
    location: "Brooklyn, NY",
    files: 5,
    age: "3d",
    initial: "S",
    color: "bg-rose-500",
  },
  {
    name: "Priya Shah",
    company: "Stripe",
    domain: "stripe.com",
    email: "priya@stripe.com",
    title: "Revenue Operations Lead",
    location: "San Francisco, CA",
    files: 8,
    age: "1d",
    initial: "P",
    color: "bg-orange-500",
  },
  {
    name: "Jordan Lee",
    company: "Linear",
    domain: "linear.app",
    email: "jordan@linear.app",
    title: "GTM Lead",
    location: "Seattle, WA",
    files: 4,
    age: "6h",
    initial: "J",
    color: "bg-emerald-500",
  },
];

const contactedLeads: Profile[] = [
  {
    name: "Marcus Hale",
    company: "Notion",
    domain: "notion.so",
    email: "marcus@notion.so",
    title: "Head of Partnerships",
    location: "Austin, TX",
    files: 3,
    age: "5d",
    initial: "M",
    color: "bg-amber-500",
  },
  {
    name: "Sofia Reyes",
    company: "Figma",
    domain: "figma.com",
    email: "sofia@figma.com",
    title: "Enterprise AE",
    location: "Los Angeles, CA",
    files: 12,
    age: "2d",
    initial: "S",
    color: "bg-lime-500",
  },
];

const qualifiedLeads: Profile[] = [
  {
    name: "Lena Park",
    company: "GitHub",
    domain: "github.com",
    email: "lena@github.com",
    title: "Solutions Architect",
    location: "Boston, MA",
    files: 9,
    age: "12h",
    initial: "L",
    color: "bg-violet-500",
  },
  {
    name: "Ethan Brooks",
    company: "Slack",
    domain: "slack.com",
    email: "ethan@slack.com",
    title: "Sales Development Rep",
    location: "Denver, CO",
    files: 2,
    age: "1w",
    initial: "E",
    color: "bg-sky-500",
  },
];

const proposalLeads: Profile[] = [
  {
    name: "Noah Patel",
    company: "Retool",
    domain: "retool.com",
    email: "noah@retool.com",
    title: "Account Executive",
    location: "Miami, FL",
    files: 6,
    age: "2d",
    initial: "N",
    color: "bg-fuchsia-500",
  },
  {
    name: "Chloe Nguyen",
    company: "Cursor",
    domain: "cursor.com",
    email: "chloe@cursor.com",
    title: "Growth Marketing Lead",
    location: "Portland, OR",
    files: 11,
    age: "8h",
    initial: "C",
    color: "bg-pink-500",
  },
];

const toProposalLead: Profile = {
  name: "Amina Okonkwo",
  company: "Intercom",
  domain: "intercom.com",
  email: "amina@intercom.com",
  title: "Customer Success Manager",
  location: "Chicago, IL",
  files: 7,
  age: "4d",
  initial: "A",
  color: "bg-cyan-500",
};

const easeOut = {
  ease: "easeOut" as const,
  duration: 0.5,
};

export function LeadKanban() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.5, once: true });

  return (
    <div
      ref={containerRef}
      className="relative bg-muted/30 flex h-full max-h-[880px] gap-3 overflow-hidden pl-24 pt-24 bg-[linear-gradient(to_bottom,var(--color-neutral-100),var(--color-neutral-50)_25%,var(--color-neutral-50)_100%)] mask-[linear-gradient(to_bottom,black,black_75%,transparent_100%)]"
    >
      <div className="absolute inset-0 -z-10 h-full w-full bg-transparent bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_14px]" />

      <motion.div
        initial={{ x: 0 }}
        animate={
          isInView
            ? {
                x: [0, 0, 310, 310, 310],
                rotateZ: [0, 2, 2, 2, 0],
                ["--y" as string]: [0, 10, 10, 10, 0],
                ["--blur" as string]: [0, 25, 25, 25, 0],
                ["--spread" as string]: [-50, -3, -3, -3, -50],
              }
            : {
                x: 0,
                ["--spread" as string]: -50,
                ["--y" as string]: 0,
                ["--blur" as string]: 0,
              }
        }
        transition={{
          ...easeOut,
          duration: 1,
          times: [0, 0.1, 0.5, 0.8, 1],
          delay: 0.45,
        }}
        className="absolute rounded-md left-[415px] top-[137px] z-10"
        style={
          {
            "--spread": 0,
            boxShadow:
              "0 calc(var(--y) * 1px) calc(var(--blur) * 1px) calc(var(--spread) * 1px) rgb(0 0 0 / 0.25)",
          } as CSSProperties
        }
      >
        <LeadCard profile={toProposalLead} className="w-[280px]" />
      </motion.div>

      <div className="flex shrink-0 flex-col gap-3 border border-muted rounded-lg bg-background p-2">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-sky-500" />
            <h3 className="text-sm font-medium text-foreground">New</h3>
            <span className="rounded-md bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
              {newLeads.length}
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          {newLeads.map((lead) => (
            <LeadCard key={lead.email} profile={lead} className="w-[280px]" />
          ))}
        </div>
      </div>

      <div className="flex shrink-0 flex-col gap-3 border border-muted rounded-lg bg-background p-2">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-amber-500" />
            <h3 className="text-sm font-medium text-foreground">Contacted</h3>
            <span className="grid grid-cols-1 grid-rows-1 rounded-md bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
              <motion.span
                initial={{ y: 0, opacity: 1 }}
                animate={
                  isInView ? { y: -10, opacity: 0 } : { y: 0, opacity: 1 }
                }
                transition={{ ...easeOut, duration: 0.3, delay: 0.5 }}
                className="col-start-1 row-start-1"
              >
                3
              </motion.span>
              <motion.span
                initial={{ y: 10, opacity: 0 }}
                animate={
                  isInView ? { y: 0, opacity: 1 } : { y: 10, opacity: 0 }
                }
                transition={{ ...easeOut, duration: 0.3, delay: 0.5 }}
                className="col-start-1 row-start-1"
              >
                2
              </motion.span>
            </span>
          </div>
        </div>
        <motion.div
          initial={{ y: 218 }}
          animate={isInView ? { y: 0 } : { y: 218 }}
          transition={{ ...easeOut, delay: 0.5 }}
          className="flex flex-col gap-2"
        >
          {contactedLeads.map((lead) => (
            <LeadCard key={lead.email} profile={lead} className="w-[280px]" />
          ))}
        </motion.div>
      </div>

      <div className="flex shrink-0 flex-col gap-3 border border-muted rounded-lg bg-background p-2">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-violet-500" />
            <h3 className="text-sm font-medium text-foreground">Qualified</h3>
            <span className="grid grid-cols-1 grid-rows-1 rounded-md bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
              <motion.span
                initial={{ y: 0, opacity: 1 }}
                animate={
                  isInView ? { y: -10, opacity: 0 } : { y: 0, opacity: 1 }
                }
                transition={{ ...easeOut, duration: 0.3, delay: 1.1 }}
                className="col-start-1 row-start-1"
              >
                2
              </motion.span>
              <motion.span
                initial={{ y: 10, opacity: 0 }}
                animate={
                  isInView ? { y: 0, opacity: 1 } : { y: 10, opacity: 0 }
                }
                transition={{ ...easeOut, duration: 0.3, delay: 1.1 }}
                className="col-start-1 row-start-1"
              >
                3
              </motion.span>
            </span>
          </div>
        </div>
        <motion.div
          initial={{ y: 0 }}
          animate={isInView ? { y: 218 } : { y: 0 }}
          transition={{ ...easeOut, delay: 0.6 }}
          className="flex flex-col gap-2"
        >
          {qualifiedLeads.map((lead) => (
            <LeadCard key={lead.email} profile={lead} className="w-[280px]" />
          ))}
        </motion.div>
      </div>

      <div className="flex shrink-0 flex-col gap-3 border border-muted rounded-lg bg-background p-2">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-emerald-500" />
            <h3 className="text-sm font-medium text-foreground">Proposal</h3>
            <span className="rounded-md bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
              {proposalLeads.length}
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          {proposalLeads.map((lead) => (
            <LeadCard key={lead.email} profile={lead} className="w-[280px]" />
          ))}
        </div>
      </div>
    </div>
  );
}
