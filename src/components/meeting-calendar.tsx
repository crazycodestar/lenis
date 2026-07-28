import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import {
  CalendarPlusIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  UserIcon,
  VideoIcon,
} from "lucide-react";
import { TypewriterInput } from "./product-demo/typewriter-input";
import { cn } from "@/lib/utils";

type CalendarMeeting = {
  id: string;
  title: string;
  attendee: string;
  day: number;
  startHour: number;
  duration: number;
  color: string;
};

const DAYS = [
  { label: "Mon", date: 27 },
  { label: "Tue", date: 28 },
  { label: "Wed", date: 29 },
  { label: "Thu", date: 30 },
  { label: "Fri", date: 31 },
] as const;

const HOURS = [9, 10, 11, 12, 13, 14, 15, 16] as const;

const HOUR_HEIGHT = 56;

const MEETING_COLORS = [
  "bg-sky-500/15 text-sky-700 border-sky-500/25 dark:text-sky-300",
  "bg-amber-500/15 text-amber-700 border-amber-500/25 dark:text-amber-300",
  "bg-violet-500/15 text-violet-700 border-violet-500/25 dark:text-violet-300",
  "bg-emerald-500/15 text-emerald-700 border-emerald-500/25 dark:text-emerald-300",
  "bg-rose-500/15 text-rose-700 border-rose-500/25 dark:text-rose-300",
] as const;

const initialMeetings: CalendarMeeting[] = [
  {
    id: "1",
    title: "Northwind kickoff",
    attendee: "Harbor Labs",
    day: 0,
    startHour: 9,
    duration: 1,
    color: MEETING_COLORS[1],
  },
  {
    id: "2",
    title: "Priya & Cole sync",
    attendee: "Acme Inc.",
    day: 1,
    startHour: 11,
    duration: 1,
    color: MEETING_COLORS[0],
  },
  {
    id: "3",
    title: "Discovery call",
    attendee: "Stripe",
    day: 2,
    startHour: 13,
    duration: 1.5,
    color: MEETING_COLORS[2],
  },
  {
    id: "4",
    title: "Product demo",
    attendee: "Linear",
    day: 3,
    startHour: 10,
    duration: 1,
    color: MEETING_COLORS[3],
  },
];

const DEMO_MEETING = {
  id: "demo",
  title: "Harbor Labs discovery",
  attendee: "Marcus Hale",
  day: 4,
  startHour: 14,
  duration: 1,
  color: MEETING_COLORS[4],
} as const satisfies CalendarMeeting;

type Phase =
  | "idle"
  | "title"
  | "attendee"
  | "day"
  | "time"
  | "click"
  | "scheduled";

function formatHour(hour: number) {
  const period = hour >= 12 ? "PM" : "AM";
  const display = hour > 12 ? hour - 12 : hour;
  return `${display} ${period}`;
}

function formatTimeRange(startHour: number, duration: number) {
  const endHour = startHour + duration;
  const format = (h: number) => {
    const whole = Math.floor(h);
    const minutes = Math.round((h - whole) * 60);
    const period = whole >= 12 ? "PM" : "AM";
    const display = whole > 12 ? whole - 12 : whole === 0 ? 12 : whole;
    return minutes === 0
      ? `${display} ${period}`
      : `${display}:${minutes.toString().padStart(2, "0")} ${period}`;
  };
  return `${format(startHour)} – ${format(endHour)}`;
}

export function MeetingCalendar() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.4, once: true });

  const [phase, setPhase] = useState<Phase>("idle");
  const [selectedDay, setSelectedDay] = useState(2);
  const [selectedHour, setSelectedHour] = useState(11);
  const [meetings, setMeetings] = useState(initialMeetings);
  const [buttonPressed, setButtonPressed] = useState(false);

  const showTitle = phase !== "idle";
  const showAttendee =
    phase === "attendee" ||
    phase === "day" ||
    phase === "time" ||
    phase === "click" ||
    phase === "scheduled";

  useEffect(() => {
    if (!isInView || phase !== "idle") return;
    const timeout = setTimeout(() => setPhase("title"), 500);
    return () => clearTimeout(timeout);
  }, [isInView, phase]);

  useEffect(() => {
    if (phase !== "day") return;
    const timeout = setTimeout(() => {
      setSelectedDay(DEMO_MEETING.day);
      setPhase("time");
    }, 450);
    return () => clearTimeout(timeout);
  }, [phase]);

  useEffect(() => {
    if (phase !== "time") return;
    const timeout = setTimeout(() => {
      setSelectedHour(DEMO_MEETING.startHour);
      setPhase("click");
    }, 450);
    return () => clearTimeout(timeout);
  }, [phase]);

  useEffect(() => {
    if (phase !== "click") return;

    const pressTimeout = setTimeout(() => setButtonPressed(true), 350);
    const scheduleTimeout = setTimeout(() => {
      setMeetings((prev) =>
        prev.some((meeting) => meeting.id === DEMO_MEETING.id)
          ? prev
          : [...prev, DEMO_MEETING],
      );
      setButtonPressed(false);
      setPhase("scheduled");
    }, 700);

    return () => {
      clearTimeout(pressTimeout);
      clearTimeout(scheduleTimeout);
    };
  }, [phase]);

  return (
    <div
      ref={containerRef}
      className="relative flex h-full max-h-[640px] min-h-[520px] gap-4 overflow-hidden bg-muted/30 p-4 pt-10 pl-6 mask-[linear-gradient(to_bottom,black,black_78%,transparent_100%)] md:p-6 md:pt-14 md:pl-10"
    >
      <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[14px_14px]" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="flex min-w-[520px] flex-1 flex-col overflow-hidden rounded-lg border border-muted bg-background"
      >
        <div className="flex items-center justify-between border-b border-muted px-4 py-3">
          <div>
            <p className="text-sm font-medium text-foreground">July 2026</p>
            <p className="text-xs text-muted-foreground">Week of Jul 27</p>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <div className="flex size-7 items-center justify-center rounded-lg">
              <ChevronLeftIcon className="size-4" />
            </div>
            <div className="flex size-7 items-center justify-center rounded-lg">
              <ChevronRightIcon className="size-4" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-[52px_repeat(5,minmax(0,1fr))] border-b border-muted">
          <div />
          {DAYS.map((d, index) => (
            <div
              key={d.label}
              className={cn(
                "flex flex-col items-center gap-0.5 border-l border-muted py-2.5 transition-colors duration-300",
                selectedDay === index && "bg-muted/60",
              )}
            >
              <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                {d.label}
              </span>
              <span
                className={cn(
                  "flex size-7 items-center justify-center rounded-full text-sm font-medium transition-colors duration-300",
                  selectedDay === index
                    ? "bg-foreground text-background"
                    : "text-foreground",
                )}
              >
                {d.date}
              </span>
            </div>
          ))}
        </div>

        <div className="relative min-h-0 flex-1 overflow-hidden">
          <div className="grid h-full grid-cols-[52px_repeat(5,minmax(0,1fr))]">
            <div className="relative">
              {HOURS.map((hour) => (
                <div
                  key={hour}
                  className="relative border-b border-muted/60"
                  style={{ height: HOUR_HEIGHT }}
                >
                  <span className="absolute -top-2 right-2 text-[10px] text-muted-foreground">
                    {formatHour(hour)}
                  </span>
                </div>
              ))}
            </div>

            {DAYS.map((d, dayIndex) => (
              <div key={d.label} className="relative border-l border-muted">
                {HOURS.map((hour) => (
                  <div
                    key={hour}
                    className={cn(
                      "border-b border-muted/60 transition-colors duration-300",
                      selectedDay === dayIndex && "bg-muted/20",
                    )}
                    style={{ height: HOUR_HEIGHT }}
                  />
                ))}

                <AnimatePresence>
                  {meetings
                    .filter((meeting) => meeting.day === dayIndex)
                    .map((meeting) => {
                      const top =
                        (meeting.startHour - HOURS[0]) * HOUR_HEIGHT + 2;
                      const height = meeting.duration * HOUR_HEIGHT - 4;

                      return (
                        <motion.div
                          key={meeting.id}
                          layout
                          initial={{ opacity: 0, scale: 0.92, y: 8 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 28,
                          }}
                          className={cn(
                            "absolute inset-x-1 overflow-hidden rounded-md border px-1.5 py-1 shadow-sm",
                            meeting.color,
                          )}
                          style={{ top, height }}
                        >
                          <p className="truncate text-[11px] font-semibold leading-tight">
                            {meeting.title}
                          </p>
                          <p className="truncate text-[10px] opacity-80">
                            {meeting.attendee}
                          </p>
                        </motion.div>
                      );
                    })}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
        className="flex w-70 shrink-0 flex-col gap-3 self-start rounded-lg border border-muted bg-background p-3 shadow-sm md:w-75"
      >
        <div className="flex items-center gap-2 px-0.5">
          <span className="flex size-7 items-center justify-center rounded-md bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
            <CalendarPlusIcon className="size-3.5" />
          </span>
          <div>
            <h3 className="text-sm font-medium text-foreground">
              Schedule meeting
            </h3>
            <p className="text-xs text-muted-foreground">
              Syncs to your calendar
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-muted-foreground">
              Title
            </span>
            <div className="flex h-8 items-center rounded-lg border border-input px-2.5 text-sm">
              {showTitle ? (
                <TypewriterInput
                  delay={0.04}
                  showCursorAfterComplete={phase === "title"}
                  onComplete={() => setPhase("attendee")}
                >
                  {DEMO_MEETING.title}
                </TypewriterInput>
              ) : (
                <span className="text-muted-foreground">Meeting title</span>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-muted-foreground">
              With
            </span>
            <div className="relative flex h-8 items-center rounded-lg border border-input px-2.5 pl-8 text-sm">
              <UserIcon className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
              {showAttendee ? (
                <TypewriterInput
                  delay={0.045}
                  showCursorAfterComplete={phase === "attendee"}
                  onComplete={() => setPhase("day")}
                >
                  {DEMO_MEETING.attendee}
                </TypewriterInput>
              ) : (
                <span className="text-muted-foreground">Attendee</span>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-muted-foreground">
              Day
            </span>
            <div className="grid grid-cols-5 gap-1">
              {DAYS.map((d, index) => (
                <motion.div
                  key={d.label}
                  animate={
                    phase !== "idle" &&
                    phase !== "title" &&
                    phase !== "attendee" &&
                    selectedDay === index
                      ? { scale: [1, 0.94, 1] }
                      : { scale: 1 }
                  }
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className={cn(
                    "rounded-md border px-0 py-1.5 text-center transition-colors duration-300",
                    selectedDay === index
                      ? "border-foreground/20 bg-foreground text-background"
                      : "border-muted bg-background text-muted-foreground",
                  )}
                >
                  <span className="block text-[10px] font-medium uppercase">
                    {d.label}
                  </span>
                  <span className="block text-xs font-semibold">{d.date}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-muted-foreground">
              Time
            </span>
            <div className="flex flex-wrap gap-1">
              {HOURS.map((hour) => (
                <motion.div
                  key={hour}
                  animate={
                    (phase === "time" ||
                      phase === "click" ||
                      phase === "scheduled") &&
                    selectedHour === hour
                      ? { scale: [1, 0.94, 1] }
                      : { scale: 1 }
                  }
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className={cn(
                    "rounded-md border px-2 py-1 text-xs transition-colors duration-300",
                    selectedHour === hour
                      ? "border-foreground/20 bg-muted text-foreground"
                      : "border-muted text-muted-foreground",
                  )}
                >
                  {formatHour(hour)}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-1 flex flex-col gap-2 border-t border-muted pt-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <ClockIcon className="size-3.5" />
            <span>
              {DAYS[selectedDay].label} {DAYS[selectedDay].date} ·{" "}
              {formatTimeRange(selectedHour, 1)}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <VideoIcon className="size-3.5" />
            <span className="truncate">meet.google.com/kqm-vldr-nex</span>
          </div>
          <motion.div
            animate={
              buttonPressed
                ? { scale: 0.96, y: 1 }
                : { scale: 1, y: 0 }
            }
            transition={{ duration: 0.12, ease: "easeOut" }}
            className={cn(
              "mt-1 flex h-8 w-full items-center justify-center rounded-lg border border-transparent bg-primary text-sm font-medium text-primary-foreground transition-opacity",
              phase === "click" || phase === "scheduled"
                ? "opacity-100"
                : "opacity-60",
            )}
          >
            Add to calendar
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
