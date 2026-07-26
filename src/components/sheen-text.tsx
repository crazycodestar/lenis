import { cn } from "@/lib/utils";
import { motion } from "motion/react";

type SheenTextProps = {
  children: React.ReactNode;
  className?: string;
  /** Seconds for one full pass of the light. */
  duration?: number;
  /** Pause between passes, in seconds. */
  repeatDelay?: number;
};

export function ShimmerText({
  children,
  className,
  duration = 1.8,
  repeatDelay = 0.35,
}: SheenTextProps) {
  const cycle = duration + repeatDelay;

  return (
    <motion.span
      className={cn(
        "inline-block bg-clip-text [-webkit-text-fill-color:transparent]",
        className,
      )}
      style={{
        backgroundImage:
          "linear-gradient(100deg, currentColor 0%, currentColor 28%, color-mix(in oklab, currentColor 20%, white) 50%, currentColor 72%, currentColor 100%)",
        backgroundSize: "200% 100%",
      }}
      animate={{
        // Hold at the end so the loop jump (end → start) happens off-screen
        backgroundPositionX: ["200%", "-200%", "-200%"],
      }}
      transition={{
        duration: cycle,
        ease: "linear",
        times: [0, duration / cycle, 1],
        repeat: Infinity,
      }}
    >
      {children}
    </motion.span>
  );
}
