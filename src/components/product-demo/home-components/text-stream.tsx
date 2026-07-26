import { motion } from "motion/react";
import { prompt } from "../home-data";
import { useHome } from "./context";
import { TextStreamOutput } from "./text-stream-output";

export function TextStream() {
  const { state } = useHome();

  return (
    <motion.div
      className="min-h-75"
      variants={{
        initial: { opacity: 0 },
        open: { opacity: 1 },
      }}
      initial="initial"
      animate={state !== "generating" ? "initial" : "open"}
      style={{ willChange: "opacity" }}
    >
      <div key="text-stream" className="flex-1 min-h-0">
        <motion.p
          variants={{
            initial: { opacity: 0, y: 10 },
            open: { opacity: 1, y: 0, transition: { delay: 0.3 } },
          }}
          initial="initial"
          animate={state !== "generating" ? "initial" : "open"}
          style={{ willChange: "opacity, transform" }}
          className="text-sm px-4 py-2 rounded-full bg-muted-foreground/10 w-fit ml-auto mb-8"
        >
          {prompt}
        </motion.p>

        {state === "generating" && <TextStreamOutput />}
      </div>
    </motion.div>
  );
}
