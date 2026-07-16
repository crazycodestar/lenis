import type { ComponentProps, PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

export function Section({
  children,
  className,
  ...props
}: ComponentProps<"section">) {
  return (
    <section className={cn("border-b", className)} {...props}>
      {children}
    </section>
  );
}

export function SectionContent({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <div className={cn("container sm:border-x mx-auto px-6 py-24", className)}>
      {children}
    </div>
  );
}
