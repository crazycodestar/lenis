import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/logo";
import { Section, SectionContent } from "@/components/ui/section";

const footerColumns = [
  {
    title: "Product",
    links: [
      { label: "Lead generation", to: "/product/lead-generation" as const },
      { label: "Automation", to: "/product/automation" as const },
      { label: "Meetings", to: "/product/meetings" as const },
      { label: "Integrations", to: "/integrations" as const },
      { label: "Pricing", to: "/pricing" as const },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", to: "/blog" as const },
      { label: "Docs", href: "#" },
      { label: "Customers", to: "/customers" as const },
      { label: "Changelog", to: "/changelog" as const },
      { label: "Security", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Contact", to: "/contact" as const },
      { label: "Press", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
      { label: "Cookies", href: "#" },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer>
      <Section className="border-b-0">
        <SectionContent className="flex flex-col gap-16 py-16 px-6">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-5">
            <div className="flex flex-col gap-4 lg:col-span-1">
              <Link
                to="/"
                className="flex w-fit items-center gap-2 text-foreground transition-opacity hover:opacity-80"
              >
                <Logo className="size-5" />
                <span className="text-sm font-medium tracking-tight">
                  Lenis
                </span>
              </Link>
              <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
                Find, qualify, and manage leads with AI, so your sales team
                spends time closing, not searching.
              </p>
            </div>

            {footerColumns.map((column) => (
              <div key={column.title} className="flex flex-col gap-3">
                <h3 className="text-sm font-medium text-foreground">
                  {column.title}
                </h3>
                <ul className="flex flex-col gap-2">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {"to" in link ? (
                        <Link
                          to={link.to}
                          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={link.href}
                          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3 border-t pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Lenis. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Twitter
              </a>
              <a
                href="#"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                LinkedIn
              </a>
              <a
                href="#"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                GitHub
              </a>
            </div>
          </div>
        </SectionContent>
      </Section>
    </footer>
  );
}
