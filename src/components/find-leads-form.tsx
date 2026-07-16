import { useEffect, useState } from "react";

import { TextEffect } from "@/components/text-effect";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { cn } from "@/lib/utils";

const placeholders = [
  "Describe your ideal customer",
  "SaaS founders at Series A startups in the US",
  "Marketing directors at e-commerce brands with 50+ employees",
  "VP Sales at B2B fintech companies with 100-500 employees",
  "HR leaders at remote-first tech companies hiring in Europe",
] as const;

export function FindLeadsForm({
  className,
  onSubmit,
  ...props
}: React.ComponentProps<"form">) {
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [value, setValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (isFocused || value.length > 0) return;

    const interval = setInterval(() => {
      setPlaceholderIndex((index) => (index + 1) % placeholders.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isFocused, value]);

  const showPlaceholder = !isFocused && value.length === 0;

  return (
    <form
      className={cn("w-full", className)}
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.(e);
      }}
      {...props}
    >
      <InputGroup className="relative bg-background h-10 shadow-lg focus-within:border-border! focus-within:ring-0!">
        {showPlaceholder && (
          <div className="pointer-events-none absolute inset-y-0 left-2.5 z-10 flex max-w-[calc(100%-7rem)] items-center overflow-hidden">
            <TextEffect
              key={placeholderIndex}
              preset="fade"
              per="char"
              as="span"
              className="truncate text-sm text-muted-foreground"
            >
              {placeholders[placeholderIndex]}
            </TextEffect>
          </div>
        )}
        <InputGroupInput
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          autoComplete="off"
          placeholder="Describe your ideal customer"
          className="placeholder:opacity-0"
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            className="h-8 px-3"
            variant="default"
            type="submit"
          >
            Find Leads
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </form>
  );
}
