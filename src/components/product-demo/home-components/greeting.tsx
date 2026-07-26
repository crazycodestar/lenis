import { motion } from "motion/react";
import { useHome } from "./context";

export function Greeting() {
  const { state } = useHome();

  return (
    <motion.h2
      key="greeting"
      variants={{
        initial: { opacity: 1, y: 0 },
        closed: { opacity: 0, y: -10 },
      }}
      initial="initial"
      animate={state !== "generating" ? "initial" : "closed"}
      className="px-3 text-xl font-medium shrink-0"
      style={{ willChange: "opacity" }}
    >
      Good Morning, John
    </motion.h2>
  );
}
