import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

export function TypewriterInput({
  children,
  className,
  onComplete,
  delay = 0.035,
  waitToStart = 0,
  cursorClassName,
  showCursorAfterComplete = true,
}: {
  children: string;
  className?: string;
  onComplete?: () => void;
  /** Seconds between each character. */
  delay?: number;
  waitToStart?: number;
  cursorClassName?: string;
  showCursorAfterComplete?: boolean;
}) {
  const [count, setCount] = useState(0);
  const onCompleteRef = useRef(onComplete);
  const hasCompletedRef = useRef(false);
  const done = count >= children.length && children.length > 0;

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    setCount(0);
    hasCompletedRef.current = false;

    let intervalId: ReturnType<typeof setInterval> | undefined;
    const startId = setTimeout(() => {
      intervalId = setInterval(() => {
        setCount((current) => {
          if (current >= children.length) {
            clearInterval(intervalId);
            return current;
          }
          return current + 1;
        });
      }, delay * 1000);
    }, waitToStart * 1000);

    return () => {
      clearTimeout(startId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [children, delay, waitToStart]);

  useEffect(() => {
    if (!done || hasCompletedRef.current) return;
    hasCompletedRef.current = true;
    onCompleteRef.current?.();
  }, [done]);

  const showCursor = !done || showCursorAfterComplete;

  return (
    <p className={cn("inline-flex items-center", className)}>
      <span>{children.slice(0, count)}</span>
      {showCursor && (
        <motion.span
          aria-hidden
          className={cn(
            "ml-px inline-block h-[0.8lh] w-px shrink-0 bg-foreground",
            cursorClassName,
          )}
          animate={done ? { opacity: [1, 0, 1, 0] } : { opacity: 1 }}
          transition={
            done
              ? {
                  duration: 1,
                  repeat: Infinity,
                  ease: "linear",
                  times: [0, 0.2, 0.5, 1],
                }
              : { duration: 0 }
          }
        />
      )}
    </p>
  );
}
