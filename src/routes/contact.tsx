import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Section, SectionContent } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <Section>
      <SectionContent className="flex flex-col gap-12 lg:flex-row lg:gap-16">
        <div className="flex flex-1 flex-col gap-4 lg:max-w-md">
          <h1 className="text-2xl font-medium tracking-normal text-pretty text-foreground sm:text-3xl">
            Contact us
          </h1>
          <p className="text-muted-foreground text-xl">
            Talk to sales, ask about Enterprise, or get help choosing the right
            plan for your team.
          </p>
          <div className="mt-4 flex flex-col gap-4 text-sm">
            <div>
              <p className="font-medium text-foreground">Sales</p>
              <a
                href="mailto:sales@lenis.dev"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                sales@lenis.dev
              </a>
            </div>
            <div>
              <p className="font-medium text-foreground">Support</p>
              <a
                href="mailto:support@lenis.dev"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                support@lenis.dev
              </a>
            </div>
            <div>
              <p className="font-medium text-foreground">Office</p>
              <p className="text-muted-foreground">
                548 Market St, San Francisco, CA
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1 rounded-lg border bg-background p-6 sm:p-8">
          {submitted ? (
            <div className="flex min-h-64 flex-col items-start justify-center gap-2">
              <h2 className="text-xl font-medium text-foreground">
                Message sent
              </h2>
              <p className="text-muted-foreground">
                Thanks for reaching out. We&apos;ll get back to you within one
                business day.
              </p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => setSubmitted(false)}
              >
                Send another message
              </Button>
            </div>
          ) : (
            <form
              className="flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-medium text-foreground">
                    Name
                  </span>
                  <Input
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Jane Smith"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-medium text-foreground">
                    Work email
                  </span>
                  <Input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="jane@company.com"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-foreground">
                  Company
                </span>
                <Input
                  name="company"
                  autoComplete="organization"
                  placeholder="Acme Inc."
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-foreground">
                  How can we help?
                </span>
                <Textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell us about your team, timeline, or questions…"
                  className="min-h-28"
                />
              </label>
              <Button type="submit" className="w-fit">
                Send message
              </Button>
            </form>
          )}
        </div>
      </SectionContent>
    </Section>
  );
}
