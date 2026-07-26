import { CircleQuestionMarkIcon, HomeIcon, SettingsIcon } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import { HomeProvider, useHome } from "./home-components/context";
import { Greeting } from "./home-components/greeting";
import { MeetingSection } from "./home-components/meeting-section";
import { PromptsSection } from "./home-components/prompts-section";
import { TextStream } from "./home-components/text-stream";

export function Home() {
  return (
    <HomeProvider>
      <HomeContent />
    </HomeProvider>
  );
}

function HomeContent() {
  const { state, setState } = useHome();

  useEffect(() => {
    const timeout = setTimeout(() => {
      setState("typing");
    }, 2000);

    return () => clearTimeout(timeout);
  }, [setState]);

  return (
    <div className="h-full w-full min-w-0 bg-muted/10 flex flex-col text-start">
      <header className="shrink-0">
        <nav className="flex items-center justify-between p-4.5">
          <div className="flex items-center gap-2">
            <HomeIcon className="size-4" />
            <h2 className="text-sm font-medium">Home</h2>
          </div>
          <div className="flex items-center gap-4 text-muted-foreground">
            <div className="flex items-center gap-2">
              <SettingsIcon className="size-4" />{" "}
              <span className="text-sm">Configure</span>
            </div>
            <div className="flex items-center gap-2">
              <CircleQuestionMarkIcon className="size-4" />
              <span className="text-sm">Help</span>
            </div>
          </div>
        </nav>
      </header>

      <motion.div
        variants={{
          initial: { y: -300 },
          open: { y: 0 },
        }}
        transition={{ duration: 0.3, damping: 10 }}
        initial="initial"
        animate={state !== "generating" ? "initial" : "open"}
        style={{ willChange: "transform" }}
        className="relative min-w-0 max-w-2xl mx-auto w-full py-8 flex flex-col gap-8 flex-1 min-h-0 pb-8"
      >
        <TextStream />
        <Greeting />
        <PromptsSection />
        <MeetingSection />
      </motion.div>
    </div>
  );
}
