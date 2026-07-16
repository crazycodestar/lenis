import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Section, SectionContent } from "./ui/section";

type Logo = {
  company: string;
  src: string;
};

const logoGroups: Logo[][] = [
  [
    { company: "Granola", src: "/logos/granola.svg" },
    { company: "Paper", src: "/logos/Paper.svg" },
    { company: "Wisprflow", src: "/logos/wisprflow.svg" },
    { company: "Apollo", src: "/logos/Apollo.svg" },
  ],
  [
    { company: "Attio", src: "/logos/Attio.svg" },
    { company: "Figma", src: "/logos/Figma.svg" },
    { company: "Jitter", src: "/logos/Jitter.svg" },
    { company: "Framer", src: "/logos/Framer.svg" },
  ],
  [
    { company: "Blacksmith", src: "/logos/blacksmith.svg" },
    { company: "Clerk", src: "/logos/clerk.svg" },
    { company: "Higgsfield", src: "/logos/higgsfield.svg" },
    { company: "Descript", src: "/logos/descript.svg" },
  ],
  [
    { company: "User Testing", src: "/logos/user-testing.svg" },
    { company: "Listen", src: "/logos/listen.svg" },
    { company: "Obvious", src: "/logos/obvious.svg" },
    { company: "Linear", src: "/logos/linear.svg" },
  ],
];

export function SocialProof() {
  const [currentGroupIndex, setCurrentGroupIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentGroupIndex((prev) => (prev + 1) % logoGroups.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const currentGroup = logoGroups[currentGroupIndex];

  return (
    <Section>
      <SectionContent className="px-0 py-0">
        <div className="bg-border flex flex-col md:flex-row gap-px">
          <div className="bg-background flex items-center justify-center self-stretch p-6">
            <p className="text-sm font-medium md:max-w-[200px]">
              Trusted by fast-growing companies around the world.
            </p>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-px lg:grid-cols-4">
            {currentGroup.map((logo, index) => (
              <div
                key={index}
                className="items-center justify-center bg-background grid overflow-hidden"
              >
                <AnimatePresence mode="sync">
                  <motion.div
                    key={logo.company}
                    className="col-start-1 row-start-1 p-4"
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -100 }}
                    transition={{ duration: 0.3, delay: index * 0.08 }}
                  >
                    <img
                      src={logo.src}
                      alt={logo.company}
                      className="h-6 w-full max-w-30 object-contain opacity-70 grayscale"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </SectionContent>
    </Section>
  );
}
