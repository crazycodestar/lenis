import type { PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

export function FeatureHeader({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-0",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function FeatureTitle({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <h2
      className={cn(
        "px-6 max-w-4xl text-2xl font-medium tracking-normal text-pretty text-foreground sm:text-3xl",
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function FeatureDescription({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <p
      className={cn(
        "px-6 flex flex-col gap-2 text-muted-foreground text-xl",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function Features({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-px bg-[linear-gradient(to_top,var(--background),transparent_300px),linear-gradient(to_right,transparent,var(--border)_50%,transparent_100%)] py-px",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function FeatureItem({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <div className={cn("bg-background w-full flex flex-col", className)}>
      {children}
    </div>
  );
}

export function FeatureItemImage({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <div className={cn("flex-1 overflow-hidden", className)}>{children}</div>
  );
}

export function FeatureItemTitle({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <h3 className={cn("text-xl font-medium text-foreground", className)}>
      {children}
    </h3>
  );
}

export function FeatureItemDescription({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <p className={cn("text-muted-foreground text-lg", className)}>{children}</p>
  );
}

export function FeatureItemContent({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return <div className={cn("pb-6 px-6", className)}>{children}</div>;
}
