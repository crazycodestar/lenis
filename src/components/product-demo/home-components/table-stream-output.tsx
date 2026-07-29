import { cn } from "@/lib/utils";
import {
  ChevronDownIcon,
  DollarSignIcon,
  ExpandIcon,
  GlobeIcon,
  HeartIcon,
  LayoutGridIcon,
  ListIcon,
  MoonIcon,
  PlusIcon,
  RefreshCwIcon,
  SearchIcon,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState, type CSSProperties } from "react";
import { ShimmerText } from "../../sheen-text";
import { leadRows, type IcpFit } from "../home-data";

type GeneratingTableStatus = "initial" | "searching" | "ranking" | "result";

export function TableStreamOutput({ onComplete }: { onComplete?: () => void }) {
  const [generatingTableStatus, setGeneratingTableStatus] =
    useState<GeneratingTableStatus>("searching");

  useEffect(() => {
    const rankingTimeout = setTimeout(() => {
      setGeneratingTableStatus("ranking");
    }, 3000);
    const resultTimeout = setTimeout(() => {
      setGeneratingTableStatus("result");
    }, 4500);

    return () => {
      clearTimeout(rankingTimeout);
      clearTimeout(resultTimeout);
    };
  }, []);

  const handleComplete = () => {
    setTimeout(() => onComplete?.(), 2000);
  };

  return (
    <motion.div className="grid grid-cols-1 grid-rows-1 mt-3">
      <motion.div
        variants={{
          initial: { opacity: 0, y: 10 },
          searching: { opacity: 1, y: 0 },
          ranking: { opacity: 0, y: -10 },
        }}
        initial="initial"
        animate={generatingTableStatus}
        className="h-fit flex gap-1.5 items-center row-start-1 col-start-1"
        style={{ willChange: "opacity, transform" }}
      >
        <SearchIcon className="size-3.5" />
        <ShimmerText className="text-sm text-muted-foreground">
          Searching for leads
        </ShimmerText>
      </motion.div>
      <motion.div
        variants={{
          initial: { opacity: 0, y: 10 },
          searching: { opacity: 0, y: 10 },
          ranking: { opacity: 1, y: 0 },
          result: { opacity: 0, y: -10 },
        }}
        initial="initial"
        animate={generatingTableStatus}
        className="h-fit flex gap-1.5 items-center row-start-1 col-start-1"
        style={{ willChange: "opacity, transform" }}
      >
        <ListIcon className="size-3.5" />
        <ShimmerText className="text-sm text-muted-foreground">
          Ranking leads based on ICP
        </ShimmerText>
      </motion.div>

      <motion.div
        className="h-57.5 row-start-1 col-start-1 overflow-hidden rounded-lg border border-muted-foreground/30 mask-[linear-gradient(to_bottom,black,black_65%,transparent_100%)]"
        variants={{
          initial: { opacity: 0 },
          result: { opacity: 1 },
        }}
        initial="initial"
        animate={generatingTableStatus}
        style={{ willChange: "opacity" }}
      >
        <DataTable
          state={generatingTableStatus !== "result" ? "initial" : "animate"}
          onComplete={handleComplete}
        />
      </motion.div>
    </motion.div>
  );
}

const icpStyles: Record<IcpFit, string> = {
  Excellent: "bg-violet-100 text-violet-700",
  Good: "bg-emerald-100 text-emerald-700",
  Medium: "bg-sky-100 text-sky-700",
  Low: "bg-orange-100 text-orange-700",
};

const arrStyles: Record<string, string> = {
  "$100M-$250M": "bg-teal-100 text-teal-700",
  "$150M-$250M": "bg-teal-100 text-teal-700",
  "$500M-$1B": "bg-violet-100 text-violet-700",
  "$1B-$10B": "bg-emerald-100 text-emerald-700",
  "$250M-$500M": "bg-sky-100 text-sky-700",
  "$50M-$100M": "bg-amber-100 text-amber-800",
};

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
        "inline-flex max-w-full items-center gap-1 truncate rounded-md px-1.5 py-0.5 text-[11px] font-medium leading-none",
        className,
      )}
    >
      {children}
    </span>
  );
}

function AiBadge() {
  return (
    <span className="rounded px-1 py-px text-[9px] font-semibold leading-none bg-violet-100 text-violet-600">
      AI
    </span>
  );
}

function getDelay(row: number, column: number, c: number) {
  return (row + column) * 0.05 + c;
}

export function DataTable({
  state,
  onComplete,
}: {
  state: "initial" | "animate";
  onComplete?: () => void;
}) {
  const c = 0.2;

  return (
    <div className="flex h-full min-w-0 flex-col bg-background text-[11px] text-foreground">
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border/70 pl-2 pr-2.5 py-1.5">
        <motion.div
          variants={{
            initial: { opacity: 0 },
            animate: { opacity: 1, transition: { delay: c } },
          }}
          initial="initial"
          animate={state}
          className="inline-flex items-center gap-1.5 rounded-md py-1 font-medium"
        >
          <LayoutGridIcon className="size-3.5 text-emerald-600" />
          <span>Top companies</span>
          <ChevronDownIcon className="size-3 text-muted-foreground" />
        </motion.div>
        <motion.div
          variants={{
            initial: { opacity: 0 },
            animate: { opacity: 1, transition: { delay: c + 0.1 } },
          }}
          initial="initial"
          animate={state}
          className="flex items-center gap-1 text-muted-foreground"
          style={{ willChange: "opacity" }}
        >
          <button
            type="button"
            className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 hover:bg-muted"
          >
            <ExpandIcon className="size-3" />
            <span>Open in new tab</span>
          </button>
        </motion.div>
      </div>

      <div className="min-h-0 flex-1 overflow-hidden">
        <motion.table
          className="w-max min-w-full border-collapse text-left"
          initial="initial"
          animate={state}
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
          <thead className="sticky top-0 z-10 bg-muted/40 text-muted-foreground">
            <tr className="border-b border-border/70">
              <th className="min-w-36 border-r border-border/60 px-2 py-1.5 font-medium">
                <motion.span
                  variants={{
                    initial: { opacity: 0 },
                    animate: {
                      opacity: 1,
                      transition: { delay: getDelay(0, 0, c) },
                    },
                  }}
                  initial="initial"
                  animate={state}
                  style={{ willChange: "opacity" }}
                  className="inline-flex items-center gap-1"
                >
                  <span className="mr-0.5 block size-3.5 rounded-full border border-muted-foreground/40" />
                  Company
                  <PlusIcon className="size-3" />
                </motion.span>
              </th>
              <th className="min-w-28 border-r border-border/60 px-2 py-1.5 font-medium">
                <motion.span
                  variants={{
                    initial: { opacity: 0 },
                    animate: {
                      opacity: 1,
                      transition: { delay: getDelay(0, 1, c) },
                    },
                  }}
                  initial="initial"
                  animate={state}
                  style={{ willChange: "opacity" }}
                  className="inline-flex items-center gap-1"
                >
                  <GlobeIcon className="size-3" />
                  Domains
                </motion.span>
              </th>
              <th className="min-w-40 border-r border-border/60 px-2 py-1.5 font-medium">
                <motion.span
                  variants={{
                    initial: { opacity: 0 },
                    animate: {
                      opacity: 1,
                      transition: { delay: getDelay(0, 2, c) },
                    },
                  }}
                  initial="initial"
                  animate={state}
                  style={{ willChange: "opacity" }}
                  className="inline-flex items-center gap-1"
                >
                  <RefreshCwIcon className="size-3" />
                  Associated deals
                </motion.span>
              </th>
              <th className="min-w-28 border-r border-border/60 bg-violet-50/70 px-2 py-1.5 font-medium">
                <motion.span
                  variants={{
                    initial: { opacity: 0 },
                    animate: {
                      opacity: 1,
                      transition: { delay: getDelay(0, 3, c) },
                    },
                  }}
                  initial="initial"
                  animate={state}
                  style={{ willChange: "opacity" }}
                  className="inline-flex items-center gap-1"
                >
                  <HeartIcon className="size-3" />
                  ICP Fit
                  <AiBadge />
                </motion.span>
              </th>
              <th className="min-w-28 bg-violet-50/70 px-2 py-1.5 font-medium">
                <motion.span
                  variants={{
                    initial: { opacity: 0 },
                    animate: {
                      opacity: 1,
                      transition: { delay: getDelay(0, 4, c) },
                    },
                  }}
                  initial="initial"
                  animate={state}
                  style={{ willChange: "opacity" }}
                  className="inline-flex items-center gap-1"
                >
                  <DollarSignIcon className="size-3" />
                  Estimated ARR
                  <AiBadge />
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
                    animate={state}
                    style={{ willChange: "opacity" }}
                    className="inline-flex items-center gap-1.5 font-medium text-foreground"
                  >
                    <span className="mx-auto block size-3.5 rounded-full border border-muted-foreground/40" />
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
                    animate={state}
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
                    animate={state}
                    style={{ willChange: "opacity" }}
                    className="flex flex-wrap gap-1"
                  >
                    {row.deals.map((deal) => (
                      <Pill
                        key={deal}
                        className="border border-border/70 bg-muted/70 text-muted-foreground"
                      >
                        <MoonIcon className="size-2.5 shrink-0" />
                        <span className="truncate">{deal}</span>
                      </Pill>
                    ))}
                  </motion.span>
                </td>
                <td className="border-r border-border/60 bg-violet-50/40 px-2 py-1.5 align-middle">
                  <motion.span
                    variants={{
                      initial: { opacity: 0 },
                      animate: {
                        opacity: 1,
                        transition: { delay: getDelay(index + 1, 3, c) },
                      },
                    }}
                    initial="initial"
                    animate={state}
                    style={{ willChange: "opacity" }}
                  >
                    <Pill className={icpStyles[row.icpFit]}>{row.icpFit}</Pill>
                  </motion.span>
                </td>
                <td className="bg-violet-50/40 px-2 py-1.5 align-middle">
                  <motion.span
                    variants={{
                      initial: { opacity: 0 },
                      animate: {
                        opacity: 1,
                        transition: { delay: getDelay(index + 1, 4, c) },
                      },
                    }}
                    initial="initial"
                    animate={state}
                    {...(index === leadRows.length - 1
                      ? {
                          onAnimationComplete: () =>
                            state === "animate" && onComplete?.(),
                        }
                      : {})}
                    style={{ willChange: "opacity" }}
                  >
                    <Pill
                      className={
                        arrStyles[row.estimatedArr] ??
                        "bg-muted text-muted-foreground"
                      }
                    >
                      {row.estimatedArr}
                    </Pill>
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
