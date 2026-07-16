import { createFileRoute } from "@tanstack/react-router";
import { Section, SectionContent } from "@/components/ui/section";
import {
  changelogEntries,
  type ChangelogBlock,
  type ChangelogEntry,
} from "@/data/changelog";

export const Route = createFileRoute("/changelog")({
  component: ChangelogPage,
});

function ChangelogBody({ blocks }: { blocks: ChangelogBlock[] }) {
  return (
    <div className="flex flex-col gap-4">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return (
              <p
                key={index}
                className="text-base leading-relaxed text-muted-foreground"
              >
                {block.text}
              </p>
            );
          case "heading":
            return (
              <h3
                key={index}
                className="pt-2 text-base font-medium text-foreground"
              >
                {block.text}
              </h3>
            );
          case "list":
            return (
              <ul
                key={index}
                className="flex list-disc flex-col gap-2 pl-5 text-base leading-relaxed text-muted-foreground"
              >
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          case "code":
            return (
              <pre
                key={index}
                className="overflow-x-auto rounded-lg border bg-foreground px-4 py-3 text-sm leading-relaxed text-background"
              >
                <code>{block.code}</code>
              </pre>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}

function ChangelogEntryItem({ entry }: { entry: ChangelogEntry }) {
  return (
    <article
      id={entry.href.replace("#", "")}
      className="relative grid grid-cols-[4.5rem_1fr] sm:grid-cols-[5.5rem_1fr]"
    >
      <div className="sticky top-16 z-10 self-start">
        <div className="relative bg-background py-1">
          <time
            dateTime={entry.date}
            className="block pr-4 text-right text-sm leading-none text-muted-foreground"
          >
            {entry.shortDate}
          </time>
          <span
            aria-hidden
            className="absolute top-1/2 right-0 size-2.5 -translate-y-1/2 translate-x-1/2 rounded-full border-2 border-background bg-muted-foreground/45"
          />
        </div>
      </div>

      <div className="relative min-w-0 pb-16 pl-6 sm:pl-8">
        <div className="flex flex-col gap-4">
          <span className="w-fit rounded-full bg-foreground px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-background uppercase">
            {entry.category}
          </span>

          <h2 className="text-2xl font-medium tracking-normal text-pretty text-foreground sm:text-3xl">
            {entry.title}
          </h2>

          <ChangelogBody blocks={entry.body} />

          <div className="mt-2 flex items-center gap-3">
            <div className="flex size-7 items-center justify-center rounded-full bg-muted text-[10px] font-medium text-muted-foreground">
              {entry.author.initials}
            </div>
            <span className="text-sm text-muted-foreground">
              {entry.author.name}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

function ChangelogPage() {
  return (
    <Section>
      <SectionContent className="flex flex-col gap-12 px-6 pb-8">
        <div>
          <h1 className="mb-1 text-2xl font-medium tracking-normal text-foreground sm:text-3xl">
            Changelog
          </h1>
          <p className="max-w-2xl text-xl text-muted-foreground">
            New features, improvements, and fixes shipping in Lenis.
          </p>
        </div>

        <div className="relative w-full max-w-3xl">
          <div
            aria-hidden
            className="absolute top-1 bottom-0 left-[4.5rem] w-px bg-border sm:left-[5.5rem]"
          />

          <div className="flex flex-col">
            {changelogEntries.map((entry) => (
              <ChangelogEntryItem key={entry.title} entry={entry} />
            ))}
          </div>
        </div>
      </SectionContent>
    </Section>
  );
}
