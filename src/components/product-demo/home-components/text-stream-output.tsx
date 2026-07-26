import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { ShimmerText } from "../../sheen-text";
import { generatedResponse } from "../home-data";
import { TypewriterEffect } from "../typewriter-effect";
import { TableStreamOutput } from "./table-stream-output";
import { useHome } from "./context";

type Status = "thinking" | "streaming" | "generate-table";

export function TextStreamOutput() {
  const [status, setStatus] = useState<Status>("thinking");
  const { setState } = useHome();

  useEffect(() => {
    const timeout = setTimeout(() => {
      setStatus("streaming");
    }, 3000);

    return () => clearTimeout(timeout);
  }, []);

  function handleComplete() {
    setState("initial");
    setTimeout(() => {
      setState("typing");
    }, 2000);
  }

  return (
    <div>
      <div className="grid grid-cols-1 grid-rows-1">
        <motion.div
          className="col-start-1 row-start-1"
          variants={{
            initial: {
              opacity: 0,
              y: 10,
            },
            thinking: {
              opacity: 1,
              y: 0,
              transition: {
                delay: 0.6,
              },
            },
            streaming: {
              opacity: 0,
              y: -10,
            },
          }}
          initial="initial"
          animate={status === "thinking" ? "thinking" : "streaming"}
        >
          <ShimmerText className="mb-2 text-sm text-muted-foreground">
            Thinking...
          </ShimmerText>
        </motion.div>
        <motion.p
          variants={{
            initial: { opacity: 0, y: 10 },
            thinking: { opacity: 0, y: 10 },
            streaming: { opacity: 1, y: 0 },
          }}
          initial="initial"
          animate={status === "thinking" ? "thinking" : "streaming"}
          className="mt-0.5 col-start-1 row-start-1 text-sm text-muted-foreground"
        >
          Thought <span className="text-muted-foreground/50">briefly</span>
        </motion.p>
      </div>
      {(status === "streaming" || status === "generate-table") && (
        <>
          <TypewriterEffect
            className="text-sm"
            onComplete={() => {
              setStatus("generate-table");
            }}
          >
            {generatedResponse}
          </TypewriterEffect>
          {status === "generate-table" && (
            <TableStreamOutput onComplete={handleComplete} />
          )}
        </>
      )}
    </div>
  );
}
