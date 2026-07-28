import {
  CheckSquareIcon,
  ChevronDownIcon,
  ClockIcon,
  ListTodoIcon,
  UserIcon,
} from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

type Assignee = {
  name: string;
  avatar: string;
};

type RecordProfile = {
  name: string;
  domain: string;
};

type DueUrgency = "today" | "tomorrow" | "soon" | "later";

type TaskRow = {
  name: string;
  due: string;
  urgency: DueUrgency;
  assignee: Assignee;
  record?: RecordProfile;
};

const dueStyles: Record<DueUrgency, string> = {
  today: "bg-rose-100 text-rose-700",
  tomorrow: "bg-amber-100 text-amber-800",
  soon: "bg-orange-100 text-orange-700",
  later: "bg-emerald-100 text-emerald-700",
};

const tasks: TaskRow[] = [
  {
    name: "Send follow-up after discovery call",
    due: "Today, 4:00 PM",
    urgency: "today",
    assignee: {
      name: "Priya Shah",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop&crop=face",
    },
    record: { name: "Harbor Labs", domain: "figma.com" },
  },
  {
    name: "Prepare pricing deck for renewal",
    due: "Tomorrow, 10:00 AM",
    urgency: "tomorrow",
    assignee: {
      name: "Marcus Hale",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face",
    },
    record: { name: "Vercel", domain: "vercel.com" },
  },
  {
    name: "Review AI-drafted outreach sequence",
    due: "Wed, 2:30 PM",
    urgency: "soon",
    assignee: {
      name: "Sofia Reyes",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face",
    },
  },
  {
    name: "Book intro call with champion",
    due: "Thu, 11:00 AM",
    urgency: "soon",
    assignee: {
      name: "Jordan Lee",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64&h=64&fit=crop&crop=face",
    },
    record: { name: "Cursor", domain: "cursor.com" },
  },
  {
    name: "Update CRM notes from last touch",
    due: "Fri, 9:00 AM",
    urgency: "soon",
    assignee: {
      name: "Amina Okonkwo",
      avatar:
        "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=64&h=64&fit=crop&crop=face",
    },
  },
  {
    name: "Share case study with buying committee",
    due: "Mon, 3:00 PM",
    urgency: "later",
    assignee: {
      name: "Ethan Brooks",
      avatar:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=64&h=64&fit=crop&crop=face",
    },
    record: { name: "Stripe", domain: "stripe.com" },
  },
  {
    name: "Assign next steps from demo recording",
    due: "Tue, 1:00 PM",
    urgency: "later",
    assignee: {
      name: "Lena Park",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=64&h=64&fit=crop&crop=face",
    },
    record: { name: "Linear", domain: "linear.app" },
  },
  {
    name: "Confirm contract redlines with legal",
    due: "Wed, 5:00 PM",
    urgency: "later",
    assignee: {
      name: "Noah Patel",
      avatar:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=64&h=64&fit=crop&crop=face",
    },
  },
  {
    name: "Send proposal after stakeholder sync",
    due: "Today, 6:30 PM",
    urgency: "today",
    assignee: {
      name: "Chloe Nguyen",
      avatar:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=64&h=64&fit=crop&crop=face",
    },
    record: { name: "Notion", domain: "notion.so" },
  },
  {
    name: "Qualify inbound demo request",
    due: "Tomorrow, 1:00 PM",
    urgency: "tomorrow",
    assignee: {
      name: "Cole Winters",
      avatar:
        "https://images.unsplash.com/photo-1463453091185-61582044d556?w=64&h=64&fit=crop&crop=face",
    },
    record: { name: "Retool", domain: "retool.com" },
  },
  {
    name: "Write mutual action plan draft",
    due: "Thu, 3:30 PM",
    urgency: "soon",
    assignee: {
      name: "Priya Shah",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop&crop=face",
    },
  },
  {
    name: "Schedule security questionnaire review",
    due: "Fri, 4:00 PM",
    urgency: "soon",
    assignee: {
      name: "Marcus Hale",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face",
    },
    record: { name: "GitHub", domain: "github.com" },
  },
  {
    name: "Nudge champion on budget timeline",
    due: "Mon, 11:00 AM",
    urgency: "later",
    assignee: {
      name: "Sofia Reyes",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face",
    },
    record: { name: "Slack", domain: "slack.com" },
  },
  {
    name: "Clean up stale opportunities in pipeline",
    due: "Tue, 9:30 AM",
    urgency: "later",
    assignee: {
      name: "Jordan Lee",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64&h=64&fit=crop&crop=face",
    },
  },
];

export function TaskTable() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.5, once: true });

  return (
    <div
      ref={containerRef}
      className="relative px-12 pt-12 mask-[linear-gradient(to_bottom,black,black_65%,transparent_100%)]"
    >
      <div className="absolute inset-0 -z-10 h-full w-full bg-muted/30 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[14px_14px]" />
      <div className="rounded-lg bg-background border border-muted-foreground/20 p-1.5">
        <div className="overflow-hidden rounded-md border border-muted-foreground/20">
          <div className="flex min-w-0 flex-col bg-background text-sm text-foreground">
            <div className="flex shrink-0 items-center gap-2 border-b border-border/70 px-2.5 py-1.5">
              <div className="inline-flex items-center gap-1.5 rounded-md">
                <ListTodoIcon className="size-3.5 text-emerald-600" />
                <span>Team tasks</span>
                <ChevronDownIcon className="size-3 text-muted-foreground" />
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-auto">
              <table className="w-max min-w-full border-collapse text-left">
                <thead className="sticky top-0 z-10 text-muted-foreground">
                  <tr className="border-b border-border/70">
                    <th className="min-w-64 border-r border-border/60 px-2 py-1.5 font-normal">
                      <span className="inline-flex items-center gap-1">
                        <CheckSquareIcon className="mr-1 size-3" />
                        Task
                      </span>
                    </th>
                    <th className="min-w-32 border-r border-border/60 px-2 py-1.5 font-normal">
                      <span className="inline-flex items-center gap-1">
                        <ClockIcon className="mr-1 size-3" />
                        Due
                      </span>
                    </th>
                    <th className="min-w-40 border-r border-border/60 px-2 py-1.5 font-normal">
                      <span className="inline-flex items-center gap-1">
                        <UserIcon className="mr-1 size-3" />
                        Assigned to
                      </span>
                    </th>
                    <th className="min-w-40 px-2 py-1.5 font-normal">
                      <span className="inline-flex items-center gap-1">
                        Record
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map((task, index) => (
                    <tr
                      key={task.name}
                      className="border-b border-border/60 last:border-b-0"
                    >
                      <td className="border-r border-border/60 px-2 py-1.5 align-middle">
                        <motion.span
                          variants={{
                            initial: { opacity: 0 },
                            animate: {
                              opacity: 1,
                              transition: { delay: index * 0.05 },
                            },
                          }}
                          initial="initial"
                          animate={isInView ? "animate" : "initial"}
                          className="inline-flex items-center gap-1.5"
                        >
                          <span className="mr-1 block size-3.5 rounded-sm border border-muted-foreground/40" />
                          <span className="truncate">{task.name}</span>
                        </motion.span>
                      </td>
                      <td className="border-r border-border/60 px-2 py-1.5 align-middle">
                        <motion.span
                          variants={{
                            initial: { opacity: 0 },
                            animate: {
                              opacity: 1,
                              transition: { delay: index * 0.05 },
                            },
                          }}
                          initial="initial"
                          animate={isInView ? "animate" : "initial"}
                          className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${dueStyles[task.urgency]}`}
                        >
                          {task.due}
                        </motion.span>
                      </td>
                      <td className="border-r border-border/60 px-2 py-1.5 align-middle">
                        <motion.span
                          variants={{
                            initial: { opacity: 0 },
                            animate: {
                              opacity: 1,
                              transition: { delay: index * 0.05 },
                            },
                          }}
                          initial="initial"
                          animate={isInView ? "animate" : "initial"}
                          className="inline-flex items-center gap-2"
                        >
                          <img
                            src={task.assignee.avatar}
                            alt=""
                            className="size-5 rounded-full object-cover"
                          />
                          <span className="truncate">{task.assignee.name}</span>
                        </motion.span>
                      </td>
                      <td className="px-2 py-1.5 align-middle">
                        {task.record ? (
                          <motion.span
                            variants={{
                              initial: { opacity: 0 },
                              animate: {
                                opacity: 1,
                                transition: { delay: index * 0.05 },
                              },
                            }}
                            initial="initial"
                            animate={isInView ? "animate" : "initial"}
                            className="inline-flex items-center gap-1.5 rounded-md border border-border/70 bg-muted/70 px-1.5 py-0.5 text-xs font-medium text-muted-foreground"
                          >
                            <img
                              src={`https://www.google.com/s2/favicons?domain=${task.record.domain}&sz=64`}
                              alt=""
                              className="size-3.5 rounded-sm"
                            />
                            <span className="truncate">{task.record.name}</span>
                          </motion.span>
                        ) : (
                          <span className="text-muted-foreground/40">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
