import {
  ChevronLeftIcon,
  ChevronRightIcon,
  LinkIcon,
  NotebookTextIcon,
} from "lucide-react";
import { motion } from "motion/react";
import {
  activeMeeting,
  participants,
  pastMeetings,
} from "../home-data";
import { useHome } from "./context";

export function MeetingSection() {
  const { state } = useHome();

  return (
    <motion.div
      key="meeting"
      variants={{
        initial: { opacity: 1 },
        closed: { opacity: 0 },
      }}
      initial="initial"
      animate={state !== "generating" ? "initial" : "closed"}
      style={{ willChange: "opacity" }}
      className="space-y-3"
    >
      <div className="flex items-center justify-between px-3">
        <h3 className="text-sm font-medium text-foreground/80">Meetings</h3>
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <p className="text-sm">Today, Mar 4</p>
          <ChevronLeftIcon className="size-4" />
          <ChevronRightIcon className="size-4" />
        </div>
      </div>

      <div className="space-y-1">
        {pastMeetings.map((meeting) => (
          <div
            key={meeting.title}
            className="flex items-center gap-3 px-3 py-2.5 text-muted-foreground"
          >
            <span className={`size-2 shrink-0 rounded-full ${meeting.dot}`} />
            <span className="flex-1 truncate text-sm line-through">
              {meeting.title}
            </span>
            <span className="shrink-0 text-sm">{meeting.time}</span>
          </div>
        ))}

        <div className="rounded-xl border border-border/60 bg-background p-3 shadow-sm">
          <div className="flex items-start gap-3">
            <span className="mt-1.5 size-2 shrink-0 rounded-full bg-emerald-500" />
            <div className="min-w-0 flex-1 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <h4 className="text-sm font-semibold text-foreground">
                  {activeMeeting.title}
                </h4>
                <span className="shrink-0 text-sm text-muted-foreground">
                  {activeMeeting.time}
                </span>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Details
                </p>
                <div className="flex items-start gap-2.5 text-sm text-foreground/80">
                  <NotebookTextIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                  <p>{activeMeeting.details}</p>
                </div>
                <div className="flex items-center gap-2.5 text-sm">
                  <LinkIcon className="size-4 shrink-0 text-muted-foreground" />
                  <span className="truncate text-foreground/80 underline underline-offset-2">
                    {activeMeeting.link}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    Participants
                  </p>
                  <span className="rounded-md bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
                    {activeMeeting.participantCount}
                  </span>
                </div>
                <div className="space-y-2.5">
                  {participants.map((person) => (
                    <div
                      key={person.name}
                      className="flex items-center gap-2.5"
                    >
                      {"avatar" in person && person.avatar ? (
                        <img
                          src={person.avatar}
                          alt=""
                          className="size-7 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex size-7 items-center justify-center rounded-full bg-amber-300 text-xs font-medium text-amber-900">
                          {person.initial}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-foreground">
                          {person.name}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {person.role}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
