import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Logo } from "@/components/logo";

const megaMenuItems = [
  {
    label: "Product",
    value: "product",
    links: [
      {
        title: "Intake",
        description: "Make your product operations self-driving",
        href: "#",
      },
      {
        title: "Plan",
        description: "Plan and navigate from idea to launch",
        href: "#",
      },
      {
        title: "Build",
        description: "Move work forward across teams and agents",
        href: "#",
      },
      {
        title: "Diffs",
        description: "Make code review effortless",
        href: "#",
      },
      {
        title: "Monitor",
        description: "Understand progress at scale",
        href: "#",
      },
      {
        title: "Integrations",
        description: "Collaborate across tools",
        href: "#",
      },
    ],
  },
  {
    label: "Resources",
    value: "resources",
    links: [
      {
        title: "About",
        description: "Meet the team",
        href: "#",
      },
      {
        title: "Careers",
        description: "We're hiring",
        href: "#",
      },
      {
        title: "Developers",
        description: "Build on the Linear API",
        href: "#",
      },
      {
        title: "Security",
        description: "Safe, secure, and private",
        href: "#",
      },
      {
        title: "Docs",
        description: "How to use Linear",
        href: "#",
      },
      {
        title: "Switch to Linear",
        description: "Migration guide",
        href: "#",
      },
      {
        title: "Enterprise",
        description: "Build products at scale",
        href: "#",
      },
      {
        title: "Mobile",
        description: "Get the mobile app",
        href: "#",
      },
    ],
  },
] as const;

const navLinks = [
  { label: "Customers", href: "#" },
  { label: "Pricing", href: "#" },
  { label: "Contact", href: "#" },
] as const;

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background">
      <div className="mx-auto flex h-14 container items-center justify-between px-6">
        <a
          href="/"
          className="flex items-center gap-2 text-foreground transition-opacity hover:opacity-80"
        >
          <Logo className="size-5" />
          <span className="text-sm font-medium tracking-tight">Lenis</span>
        </a>

        <div className="flex items-center">
          <NavigationMenu align="start" className="max-w-none flex-none">
            <NavigationMenuList className="gap-0.5">
              {megaMenuItems.map((item) => (
                <NavigationMenuItem key={item.value} value={item.value}>
                  <NavigationMenuTrigger>{item.label}</NavigationMenuTrigger>
                  <NavigationMenuContent className="p-0">
                    <div className="w-[720px] p-5">
                      <div className="grid grid-cols-3 gap-x-8 gap-y-6">
                        {item.links.map((link) => (
                          <NavigationMenuLink
                            key={link.title}
                            href={link.href}
                            className="group -m-2 flex flex-col items-start gap-1 rounded-md p-2 transition-colors hover:bg-accent focus:bg-accent"
                          >
                            <span className="text-xs text-muted-foreground">
                              {link.title}
                            </span>
                            <span className="text-sm leading-snug text-popover-foreground">
                              {link.description}
                            </span>
                          </NavigationMenuLink>
                        ))}
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ))}

              {navLinks.map((link) => (
                <NavigationMenuItem key={link.label} value={link.label}>
                  <NavigationMenuLink href={link.href}>
                    {link.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          <div className="mx-4 h-4 w-px bg-border" aria-hidden="true" />

          <div className="flex items-center gap-3">
            <a
              href="#"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Log in
            </a>
            <Button className="h-8 px-4 text-sm font-medium">Sign up</Button>
          </div>
        </div>
      </div>
    </header>
  );
}
