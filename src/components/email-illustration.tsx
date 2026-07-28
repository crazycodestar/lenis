import {
  BoldIcon,
  ItalicIcon,
  LinkIcon,
  PaperclipIcon,
  SmileIcon,
  UnderlineIcon,
  XIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type EmailDraft = {
  to: {
    email: string;
    domain: string;
  };
  cc?: {
    name: string;
    email: string;
    avatar: string;
  };
  subject: string;
  greeting: string;
  body: string[];
  signOff: string;
};

const drafts: EmailDraft[] = [
  {
    to: { email: "samson@vercel.com", domain: "vercel.com" },
    cc: {
      name: "Priya",
      email: "priya@lenis.ai",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop&crop=face",
    },
    subject: "Quick follow-up on our conversation",
    greeting: "Hi Samson,",
    body: [
      "Great chatting earlier. I put together a short overview of how Lenis can help the Vercel sales team automate follow-ups without losing the personal touch.",
      "Would next Tuesday at 2pm work for a quick 20-minute walkthrough?",
    ],
    signOff: "Priya",
  },
  {
    to: { email: "lena@github.com", domain: "github.com" },
    subject: "Sharing the demo recording + next steps",
    greeting: "Hi Lena,",
    body: [
      "Thanks for jumping on the call today. Attached is the recording and a short summary of the workflow we walked through.",
      "Happy to loop in your RevOps lead whenever you're ready.",
    ],
    signOff: "Marcus",
  },
  {
    to: { email: "sofia@figma.com", domain: "figma.com" },
    cc: {
      name: "Jordan",
      email: "jordan@lenis.ai",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64&h=64&fit=crop&crop=face",
    },
    subject: "Introducing Lenis for your outbound team",
    greeting: "Hi Sofia,",
    body: [
      "I noticed Figma's team has been scaling outbound quickly. Lenis can help qualify replies and keep every thread warm automatically.",
      "Open to a brief intro this week?",
    ],
    signOff: "Amina",
  },
  {
    to: { email: "noah@retool.com", domain: "retool.com" },
    subject: "Checking in on the pilot timeline",
    greeting: "Hi Noah,",
    body: [
      "Just bumping this to the top of your inbox. We'd love to lock a start date for the pilot before end of month.",
      "Any blockers I can help clear on our side?",
    ],
    signOff: "Ethan",
  },
  {
    to: { email: "chloe@cursor.com", domain: "cursor.com" },
    subject: "Case study + pricing for the growth team",
    greeting: "Hi Chloe,",
    body: [
      "As promised, here's the case study from a similar GTM team and a one-pager on pricing for the growth seat bundle.",
      "Let me know if Thursday still works to review together.",
    ],
    signOff: "Sofia",
  },
];

export function EmailIllustration() {
  return (
    <div className="relative flex min-h-[520px] items-start justify-center overflow-hidden px-6 pt-16 pb-10 mask-[linear-gradient(to_bottom,black,black_88%,transparent_100%)]">
      <div className="absolute inset-0 h-full w-full bg-background bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[14px_14px]" />

      <div className="relative z-10 w-full max-w-md">
        {drafts.map((draft, index) => {
          const isFront = index === 0;

          return (
            <div
              key={draft.subject}
              className={cn(
                "w-full overflow-hidden rounded-lg border border-muted bg-background shadow-sm",
                isFront ? "relative" : "absolute inset-x-0 top-0",
              )}
              style={
                isFront
                  ? { zIndex: drafts.length }
                  : {
                      zIndex: drafts.length - index,
                      transform: `translateY(${-index * 11}px) scale(${1 - index * 0.035})`,
                      transformOrigin: "top center",
                      opacity: 1 - index * 0.06,
                    }
              }
            >
              <EmailCard draft={draft} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

function EmailCard({ draft }: { draft: EmailDraft }) {
  return (
    <>
      <div className="flex items-center justify-between border-b border-muted px-3 py-2.5">
        <p className="truncate text-sm font-medium text-foreground">
          {draft.subject}
        </p>
        <XIcon className="size-4 shrink-0 text-muted-foreground" />
      </div>

      <div className="flex flex-col">
        <FakeField label="From">
          <span className="text-sm text-foreground">you@lenis.ai</span>
        </FakeField>

        <FakeField label="To">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-sky-200 bg-sky-50 px-1.5 py-0.5 text-xs font-medium text-sky-700">
            <img
              src={`https://www.google.com/s2/favicons?domain=${draft.to.domain}&sz=64`}
              alt=""
              className="size-3.5 rounded-sm"
            />
            {draft.to.email}
          </span>
        </FakeField>

        {draft.cc ? (
          <FakeField label="Cc">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-border/70 bg-muted/70 px-1.5 py-0.5 text-xs font-medium text-muted-foreground">
              <img
                className="size-3.5 rounded-full object-cover"
                src={draft.cc.avatar}
                alt=""
              />
              {draft.cc.email}
            </span>
          </FakeField>
        ) : null}

        <FakeField label="Subject" last>
          <span className="truncate text-sm text-foreground">
            {draft.subject}
          </span>
        </FakeField>
      </div>

      <div className="min-h-48 space-y-3 border-b border-muted px-3 py-3">
        <p className="text-sm text-foreground">{draft.greeting}</p>
        {draft.body.map((paragraph) => (
          <p
            key={paragraph}
            className="text-sm leading-relaxed text-muted-foreground"
          >
            {paragraph}
          </p>
        ))}
        <p className="text-sm text-foreground">
          Best,
          <br />
          {draft.signOff}
        </p>
      </div>

      <div className="flex items-center justify-between gap-3 px-3 py-2.5">
        <div className="flex items-center gap-2.5 text-muted-foreground">
          <BoldIcon className="size-3.5" />
          <ItalicIcon className="size-3.5" />
          <UnderlineIcon className="size-3.5" />
          <LinkIcon className="size-3.5" />
          <PaperclipIcon className="size-3.5" />
          <SmileIcon className="size-3.5" />
        </div>
        <div className="flex h-8 items-center justify-center rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground">
          Send
        </div>
      </div>
    </>
  );
}

function FakeField({
  label,
  children,
  last = false,
}: {
  label: string;
  children: ReactNode;
  last?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-1.5 px-3 py-0.5 ${last ? "" : "border-b border-muted"}`}
    >
      <span className="w-12 shrink-0 text-xs font-medium text-muted-foreground">
        {label}
      </span>
      <div className="flex min-h-8 min-w-0 flex-1 items-center">{children}</div>
    </div>
  );
}
