import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { cn } from "@/lib/utils";

export function FindLeadsForm({
  className,
  onSubmit,
  ...props
}: React.ComponentProps<"form">) {
  return (
    <form
      className={cn("w-full", className)}
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.(e);
      }}
      {...props}
    >
      <InputGroup className="h-10 shadow-lg focus-within:border-border! focus-within:ring-0!">
        <InputGroupInput placeholder="Describe your ideal customer" />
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
