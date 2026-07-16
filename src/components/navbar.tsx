import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDownIcon, MenuIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";

const NAV_HEIGHT = 56;

type NavTheme = "default" | "dark" | "developer" | "security";

const themedSections: { id: string; theme: NavTheme }[] = [
  { id: "developer-features", theme: "developer" },
  { id: "security", theme: "security" },
];

const megaMenuItems = [
  {
    label: "Product",
    value: "product",
    links: [
      {
        title: "Lead generation",
        description: "Find and qualify leads that match your ICP",
        to: "/product/lead-generation",
      },
      {
        title: "Automation",
        description: "Email and LinkedIn outreach on autopilot",
        to: "/product/automation",
      },
      {
        title: "Meetings",
        description: "Schedule, prepare, and capture every call",
        to: "/product/meetings",
      },
      {
        title: "Integrations",
        description: "Connect Lenis to your existing stack",
        to: "/integrations",
      },
    ],
  },
] as const;

const navLinks = [
  { label: "Customers", to: "/customers" },
  { label: "Pricing", to: "/pricing" },
  { label: "Blog", to: "/blog" },
  { label: "Changelog", to: "/changelog" },
  { label: "Contact", to: "/contact" },
] as const;

const productLinks = megaMenuItems[0].links;

export function Navbar() {
  const [theme, setTheme] = useState<NavTheme>("default");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(true);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const sections = themedSections
      .map(({ id, theme }) => {
        const el = document.getElementById(id);
        return el ? { el, theme } : null;
      })
      .filter(
        (item): item is { el: HTMLElement; theme: NavTheme } => item !== null,
      );

    if (sections.length === 0) {
      setTheme("default");
      return;
    }

    const intersecting = new Map<Element, NavTheme>();
    let observer: IntersectionObserver;

    const syncTheme = () => {
      const next = sections.find(({ el }) => intersecting.has(el))?.theme;
      setTheme(next ?? "default");
    };

    const observe = () => {
      observer?.disconnect();
      intersecting.clear();
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const match = sections.find(({ el }) => el === entry.target);
              if (match) intersecting.set(entry.target, match.theme);
            } else {
              intersecting.delete(entry.target);
            }
          }
          syncTheme();
        },
        {
          rootMargin: `0px 0px -${window.innerHeight - NAV_HEIGHT}px 0px`,
          threshold: 0,
        },
      );
      for (const { el } of sections) {
        observer.observe(el);
      }
    };

    observe();
    window.addEventListener("resize", observe);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", observe);
    };
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-border bg-background transition-colors",
        theme !== "default" && theme,
      )}
    >
      <div className="mx-auto flex h-14 container items-center justify-between px-6">
        <Link
          to="/"
          className="flex items-center gap-2 text-foreground transition-opacity hover:opacity-80"
        >
          <Logo className="size-5" />
          <span className="text-sm font-medium tracking-tight">Lenis</span>
        </Link>

        <div className="flex items-center">
          <NavigationMenu
            align="center"
            className="hidden max-w-none flex-none md:flex"
          >
            <NavigationMenuList className="gap-0.5">
              {megaMenuItems.map((item) => (
                <NavigationMenuItem key={item.value} value={item.value}>
                  <NavigationMenuTrigger>{item.label}</NavigationMenuTrigger>
                  <NavigationMenuContent className="p-0">
                    <div className="w-[500px] p-5">
                      <div className="grid grid-cols-2 gap-x-8 gap-y-6">
                        {item.links.map((link) => (
                          <NavigationMenuLink
                            key={link.title}
                            render={<Link to={link.to} />}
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
                  <NavigationMenuLink
                    render={<Link to={link.to} />}
                    className="data-status-active:bg-muted/50"
                  >
                    {link.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          <div
            className="mx-3 hidden h-4 w-px bg-border md:mx-4 md:block"
            aria-hidden="true"
          />

          <div className="flex items-center gap-3">
            <a
              href="#"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Log in
            </a>
            <Button className="h-8 px-4 text-sm font-medium">Sign up</Button>

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                className="text-foreground"
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden"
                    aria-label="Open menu"
                  />
                }
              >
                <MenuIcon className="size-5" />
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-full gap-0 p-0 sm:max-w-sm"
              >
                <SheetHeader className="border-b">
                  <SheetTitle className="flex items-center gap-2">
                    <Logo className="size-5" />
                    Menu
                  </SheetTitle>
                </SheetHeader>

                <nav className="flex flex-1 flex-col overflow-y-auto p-2">
                  <Collapsible open={productOpen} onOpenChange={setProductOpen}>
                    <CollapsibleTrigger className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium text-foreground transition-colors hover:bg-muted">
                      Product
                      <ChevronDownIcon
                        className={cn(
                          "size-4 text-muted-foreground transition-transform",
                          productOpen && "rotate-180",
                        )}
                      />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="overflow-hidden">
                      <div className="mt-1 mb-2 ml-2 flex flex-col gap-0.5 border-l pl-3">
                        {productLinks.map((link) => (
                          <Link
                            key={link.title}
                            to={link.to}
                            className="rounded-lg px-3 py-2.5 transition-colors hover:bg-muted"
                            onClick={() => setMobileOpen(false)}
                          >
                            <span className="block text-sm font-medium text-foreground">
                              {link.title}
                            </span>
                            <span className="mt-0.5 block text-xs text-muted-foreground">
                              {link.description}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </CollapsibleContent>
                  </Collapsible>

                  {navLinks.map((link) => (
                    <Link
                      key={link.label}
                      to={link.to}
                      className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
