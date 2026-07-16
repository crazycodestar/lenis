import type { ComponentProps, PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

export function FeatureCard({
  children,
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      className={cn("bg-muted border rounded-lg flex flex-col", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function FeatureCardImage({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <div className={cn("min-h-84 xl:min-h-96 flex-1", className)}>
      {children}
    </div>
  );
}

export function FeatureCardContent({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return <div className={cn("px-3 pb-6", className)}>{children}</div>;
}

export function FeatureCardTitle({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <h3
      className={cn(
        "text-lg font-medium tracking-normal text-pretty text-foreground sm:text-xl",
        className,
      )}
    >
      {children}
    </h3>
  );
}

export function FeatureCardDescription({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <span className={cn("text-muted-foreground", className)}>{children}</span>
  );
}
