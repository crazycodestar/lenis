import { useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheckIcon, PlusIcon, SearchIcon } from "lucide-react";
import { Section, SectionContent } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  integrationCategories,
  type Integration,
  type IntegrationCategory,
} from "@/data/integrations";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/integrations")({
  component: IntegrationsPage,
});

function IntegrationCard({ integration }: { integration: Integration }) {
  return (
    <a
      href={integration.href}
      className="group flex flex-col gap-4 rounded-xl border bg-background p-5 transition-colors hover:bg-muted/40"
    >
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border bg-muted/50 p-2">
          <img
            src={integration.logo}
            alt=""
            className="h-full w-full object-contain opacity-80"
          />
        </div>
        <div className="min-w-0">
          <p className="font-medium text-foreground transition-opacity group-hover:opacity-80">
            {integration.name}
          </p>
          <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
            By {integration.author}
            <BadgeCheckIcon className="size-3 text-primary" />
          </p>
        </div>
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {integration.description}
      </p>
    </a>
  );
}

function CategorySection({
  category,
  integrations,
}: {
  category: IntegrationCategory;
  integrations: Integration[];
}) {
  if (integrations.length === 0) return null;

  return (
    <section id={category.id} className="scroll-mt-24">
      <div className="mb-5">
        <h2 className="text-lg font-medium text-foreground">{category.label}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {category.description}
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {integrations.map((integration) => (
          <IntegrationCard key={integration.name} integration={integration} />
        ))}
      </div>
    </section>
  );
}

function IntegrationsPage() {
  const searchRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState(
    integrationCategories[0]?.id ?? "essentials",
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredCategories = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return integrationCategories;

    return integrationCategories
      .map((category) => ({
        ...category,
        integrations: category.integrations.filter(
          (integration) =>
            integration.name.toLowerCase().includes(normalized) ||
            integration.description.toLowerCase().includes(normalized) ||
            category.label.toLowerCase().includes(normalized),
        ),
      }))
      .filter((category) => category.integrations.length > 0);
  }, [query]);

  const scrollToCategory = (id: string) => {
    setActiveCategory(id);
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <>
      <Section>
        <SectionContent className="flex flex-col gap-10 px-0 pb-0 pt-16">
          <div className="flex flex-col gap-4 px-6 sm:flex-row sm:items-end sm:justify-between">
            <h1 className="text-3xl font-medium tracking-normal text-foreground sm:text-4xl">
              Integrations
            </h1>
            <label className="relative w-full sm:max-w-xs">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                ref={searchRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search integrations…"
                className="h-9 pl-8 pr-12"
                aria-label="Search integrations"
              />
              <kbd className="pointer-events-none absolute top-1/2 right-2.5 hidden -translate-y-1/2 rounded border bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground sm:inline">
                ⌘K
              </kbd>
            </label>
          </div>

          <div className="grid gap-10 border-t px-6 py-10 lg:grid-cols-[220px_1fr] lg:gap-12">
            <aside className="lg:sticky lg:top-20 lg:self-start">
              <nav aria-label="Integration categories">
                <ul className="flex gap-1 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
                  {integrationCategories.map((category) => (
                    <li key={category.id}>
                      <button
                        type="button"
                        onClick={() => scrollToCategory(category.id)}
                        className={cn(
                          "w-full whitespace-nowrap rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors",
                          activeCategory === category.id
                            ? "bg-muted text-foreground"
                            : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                        )}
                      >
                        {category.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            <div className="flex flex-col gap-14">
              {filteredCategories.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No integrations match “{query}”.
                </p>
              ) : (
                filteredCategories.map((category) => (
                  <CategorySection
                    key={category.id}
                    category={category}
                    integrations={category.integrations}
                  />
                ))
              )}
            </div>
          </div>
        </SectionContent>
      </Section>

      <Section>
        <SectionContent className="flex flex-col items-center gap-5 py-24 text-center">
          <div className="flex size-14 items-center justify-center rounded-xl border bg-muted">
            <PlusIcon className="size-6 text-foreground" />
          </div>
          <div className="flex max-w-md flex-col gap-2">
            <h2 className="text-2xl font-medium tracking-normal text-foreground sm:text-3xl">
              Build your own integration
            </h2>
            <p className="text-muted-foreground text-lg">
              Create a custom connection with the Lenis API and submit it to the
              directory.
            </p>
          </div>
          <Button
            className="h-9 px-5"
            nativeButton={false}
            render={<Link to="/contact" />}
          >
            Start building
          </Button>
        </SectionContent>
      </Section>
    </>
  );
}
