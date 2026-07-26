import { motion } from "motion/react";

export function TypewriterEffect({
  children,
  className,
  onComplete,
  delay = 0.01,
  duration = 0.2,
  waitToStart = 0,
}: {
  children: string;
  className?: string;
  onComplete?: () => void;
  delay?: number;
  duration?: number;
  waitToStart?: number;
}) {
  const segments = children.split(/(\s+)/);
  const lastIndex = children.length - 1;
  let charIndex = 0;

  return (
    <p className={className}>
      {segments.map((segment, segmentIndex) => {
        const isWhitespace = /^\s+$/.test(segment);

        if (isWhitespace) {
          return segment.split("").map((char) => {
            const index = charIndex++;
            return (
              <motion.span
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration,
                  delay: waitToStart + index * delay,
                }}
                onAnimationComplete={
                  index === lastIndex ? onComplete : undefined
                }
                style={{ willChange: "opacity" }}
              >
                {char}
              </motion.span>
            );
          });
        }

        const startIndex = charIndex;
        const chars = segment.split("");
        charIndex += chars.length;

        return (
          <span key={segmentIndex} className="inline-block">
            {chars.map((char, offset) => {
              const index = startIndex + offset;
              return (
                <motion.span
                  key={index}
                  className="inline-block"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    duration,
                    delay: waitToStart + index * delay,
                  }}
                  onAnimationComplete={
                    index === lastIndex ? onComplete : undefined
                  }
                  style={{ willChange: "opacity" }}
                >
                  {char}
                </motion.span>
              );
            })}
          </span>
        );
      })}
    </p>
  );
}
