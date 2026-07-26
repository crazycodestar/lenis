import { cn } from "@/lib/utils";
import { ArrowUpIcon, PlusIcon } from "lucide-react";
import { motion } from "motion/react";
import { prompt, prompts } from "../home-data";
import { TypewriterInput } from "../typewriter-input";
import { useHome } from "./context";

export function PromptsSection() {
  const { state, setState } = useHome();

  const handlePromptComplete = () => {
    setTimeout(() => {
      setState("generating");
    }, 500);
  };

  return (
    <motion.div className="min-w-0 space-y-4 shrink-0">
      <div
        className={cn(
          "bg-background flex min-h-37.5 flex-col transition-shadow rounded-lg border border-muted-foreground/30 px-3 py-2.5",
          state === "typing" && "ring-3 ring-input",
        )}
      >
        <div className="flex-1">
          {state === "initial" && (
            <p className="text-muted-foreground">Ask anything...</p>
          )}
          {state === "typing" && (
            <TypewriterInput onComplete={handlePromptComplete}>
              {prompt}
            </TypewriterInput>
          )}
          {state === "generating" && (
            <motion.p
              className="text-muted-foreground"
              variants={{
                initial: { opacity: 0 },
                open: { opacity: 1 },
              }}
              initial="initial"
              animate={state !== "generating" ? "initial" : "open"}
              style={{ willChange: "opacity, transform" }}
            >
              Ask follow up...
            </motion.p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <div className="p-2">
            <PlusIcon className="size-4 text-muted-foreground" />
          </div>
          <div className="ml-auto rounded-lg bg-primary p-2 text-primary-foreground">
            <ArrowUpIcon className="size-4" />
          </div>
        </div>
      </div>

      <motion.div
        key="prompts"
        variants={{
          initial: { opacity: 1 },
          closed: { opacity: 0 },
        }}
        initial="initial"
        animate={state !== "generating" ? "initial" : "closed"}
        style={{ willChange: "opacity" }}
        className="flex justify-center items-center gap-2"
      >
        {prompts.map(({ text, icon: Icon, color }) => (
          <div
            key={text}
            className="bg-background flex shrink-0 items-center gap-2 rounded-lg p-1 pr-1.5 border"
          >
            <div className={`shrink-0 p-1 rounded-sm border-[0.5px] ${color}`}>
              <Icon className="size-3" />
            </div>
            <span className="text-sm whitespace-nowrap">{text}</span>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}
