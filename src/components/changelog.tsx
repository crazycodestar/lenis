import { Link } from "@tanstack/react-router";
import { ArrowRightIcon } from "lucide-react";
import { Section, SectionContent } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { changelogEntries } from "@/data/changelog";
import { cn } from "@/lib/utils";

export function Changelog({
  limit = 4,
  showViewAll = true,
}: {
  limit?: number;
  showViewAll?: boolean;
}) {
  const entries = changelogEntries.slice(0, limit);

  return (
    <Section>
      <SectionContent className="flex flex-col gap-10 px-0">
        <h2 className="px-6 text-2xl font-medium tracking-normal text-foreground sm:text-3xl">
          Changelog
        </h2>

        <div className="overflow-x-auto scrollbar-hide">
          <div
            className="relative grid grid--2 w-fit gap-0 px-6"
            style={{
              gridTemplateColumns: `repeat(${entries.length}, minmax(240px, 1fr))`,
            }}
          >
            <div
              aria-hidden
              className="absolute top-[11px] right-6 left-6 h-px bg-border"
            />

            {entries.map((entry, index) => (
              <a
                key={entry.title}
                href={entry.href}
                className="group relative flex flex-col gap-4 pr-8 pt-8"
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-0 -left-2 flex size-[22px] items-center justify-center rounded-full border bg-background",
                    index === 0 ? "border-primary/40" : "border-border",
                  )}
                >
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      index === 0 ? "bg-primary" : "bg-muted-foreground/50",
                    )}
                  />
                </span>

                <h3 className="text-base font-medium text-foreground transition-opacity group-hover:opacity-70">
                  {entry.title}
                </h3>
                <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                  {entry.description}
                </p>
                <time
                  dateTime={entry.date}
                  className="mt-auto text-xs font-medium tracking-wide text-muted-foreground/70 uppercase"
                >
                  {entry.dateLabel}
                </time>
              </a>
            ))}
          </div>
        </div>

        {showViewAll && (
          <div className="px-6">
            <Button
              variant="ghost"
              className="w-fit -ml-2 text-foreground"
              nativeButton={false}
              render={<Link to="/changelog" />}
            >
              View all <ArrowRightIcon />
            </Button>
          </div>
        )}
      </SectionContent>
    </Section>
  );
}
