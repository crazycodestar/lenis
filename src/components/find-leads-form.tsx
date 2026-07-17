import { useEffect, useState } from "react";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { cn } from "@/lib/utils";

const placeholders = [
  "Describe your ideal customer",
  "SaaS founders at Series A startups in the US",
  "Marketing directors at e-commerce brands with 50+ employees",
  "VP Sales at B2B fintech companies with 100-500 employees",
  "HR leaders at remote-first tech companies hiring in Europe",
] as const;

const TYPE_MS = 40;
const DELETE_MS = 24;
const HOLD_MS = 1600;
const GAP_MS = 400;

function useTypewriterPlaceholder(active: boolean) {
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [typedPlaceholder, setTypedPlaceholder] = useState("");

  useEffect(() => {
    if (!active) {
      setTypedPlaceholder("");
      return;
    }

    const fullText = placeholders[placeholderIndex];
    let charIndex = 0;
    let deleting = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    const tick = () => {
      if (!deleting) {
        charIndex += 1;
        setTypedPlaceholder(fullText.slice(0, charIndex));

        if (charIndex >= fullText.length) {
          timeoutId = setTimeout(() => {
            deleting = true;
            tick();
          }, HOLD_MS);
          return;
        }

        timeoutId = setTimeout(tick, TYPE_MS);
        return;
      }

      charIndex -= 1;
      setTypedPlaceholder(fullText.slice(0, Math.max(charIndex, 0)));

      if (charIndex <= 0) {
        timeoutId = setTimeout(() => {
          setPlaceholderIndex((index) => (index + 1) % placeholders.length);
        }, GAP_MS);
        return;
      }

      timeoutId = setTimeout(tick, DELETE_MS);
    };

    timeoutId = setTimeout(tick, TYPE_MS);

    return () => clearTimeout(timeoutId);
  }, [placeholderIndex, active]);

  return typedPlaceholder || " ";
}

type FindLeadsFormProps = React.ComponentProps<"form">;

function useFindLeadsFormState() {
  const [value, setValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const showPlaceholder = !isFocused && value.length === 0;
  const placeholder = useTypewriterPlaceholder(showPlaceholder);

  return {
    value,
    setValue,
    isFocused,
    setIsFocused,
    placeholder,
  };
}

export function FindLeadsDesktopForm({
  className,
  onSubmit,
  ...props
}: FindLeadsFormProps) {
  const { value, setValue, setIsFocused, placeholder } =
    useFindLeadsFormState();

  return (
    <form
      className={cn("w-full", className)}
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.(e);
      }}
      {...props}
    >
      <InputGroup className="relative h-10 bg-background shadow-lg focus-within:border-border! focus-within:ring-0!">
        <InputGroupInput
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          autoComplete="off"
          placeholder={placeholder}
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

export function FindLeadsMobileForm({
  className,
  onSubmit,
  ...props
}: FindLeadsFormProps) {
  const { value, setValue, setIsFocused, placeholder } =
    useFindLeadsFormState();

  return (
    <form
      className={cn("w-full", className)}
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.(e);
      }}
      {...props}
    >
      <InputGroup className="relative bg-background shadow-lg focus-within:border-border! focus-within:ring-0!">
        <InputGroupTextarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          autoComplete="off"
          placeholder={placeholder}
        />
        <InputGroupAddon className="flex justify-end" align="block-end">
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

export function FindLeadsForm({ className, ...props }: FindLeadsFormProps) {
  return (
    <>
      <FindLeadsMobileForm className={cn("sm:hidden", className)} {...props} />
      <FindLeadsDesktopForm
        className={cn("hidden sm:block", className)}
        {...props}
      />
    </>
  );
}
