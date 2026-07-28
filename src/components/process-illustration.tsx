import { cn } from "@/lib/utils";
import { motion, useInView } from "motion/react";
import { createContext, useContext, useRef } from "react";

const ProcessIllustrationContext = createContext(false);

function useProcessActive() {
  return useContext(ProcessIllustrationContext);
}

export function CashIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="0.5"
        y="0.5"
        width="19"
        height="19"
        rx="5.5"
        fill="#E5EEFF"
      ></rect>
      <rect
        x="0.5"
        y="0.5"
        width="19"
        height="19"
        rx="5.5"
        stroke="#D6E5FF"
      ></rect>
      <path
        d="M5.5 7.9517L5.50003 12.0484C5.50004 13.1696 5.50004 13.7302 5.71803 14.158C5.90977 14.5343 6.21573 14.8403 6.59206 15.032C7.01988 15.25 7.57993 15.25 8.70004 15.25H11.3C12.4201 15.25 12.9802 15.25 13.408 15.032C13.7843 14.8403 14.0903 14.5343 14.282 14.158C14.5 13.7302 14.5 13.1701 14.5 12.05V7.75011V7.75009C14.5 6.81824 14.5 6.35232 14.3478 5.98481C14.1448 5.49468 13.7554 5.10528 13.2652 4.9023C12.8977 4.7501 12.4318 4.75011 11.5 4.75014L8.69999 4.75014C7.57989 4.75014 7.01984 4.75014 6.59202 4.96813C6.21569 5.15988 5.90973 5.46584 5.71798 5.84217C5.5 6.26999 5.5 6.83055 5.5 7.95167L5.5 7.9517Z"
        stroke="#407FF2"
        strokeLinecap="round"
        strokeLinejoin="round"
      ></path>
      <path
        d="M10.0001 6.22015V7.0794"
        stroke="#407FF2"
        strokeLinecap="round"
      ></path>
      <path
        d="M9.99988 11.3756V12.2349"
        stroke="#407FF2"
        strokeLinecap="round"
      ></path>
      <path
        d="M8.48368 11.3766H10.6959C11.0036 11.3766 11.2986 11.2634 11.5162 11.062C11.7337 10.8606 11.8559 10.5874 11.8559 10.3025C11.8559 10.0177 11.7337 9.74449 11.5162 9.54307C11.2986 9.34165 11.0036 9.22849 10.6959 9.22849H9.30392C8.99627 9.22849 8.70122 9.11533 8.48368 8.9139C8.26613 8.71248 8.14392 8.43929 8.14392 8.15444C8.14392 7.86958 8.26613 7.59639 8.48368 7.39497C8.70122 7.19354 8.99627 7.08038 9.30392 7.08038H11.4847"
        stroke="#407FF2"
        strokeLinecap="round"
      ></path>
      <path d="M5.50342 13.6747H14.5" stroke="#407FF2"></path>
    </svg>
  );
}

export function SwitchIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="0.5"
        y="0.5"
        width="19"
        height="19"
        rx="5.5"
        fill="#E5EEFF"
      ></rect>
      <rect
        x="0.5"
        y="0.5"
        width="19"
        height="19"
        rx="5.5"
        stroke="#D6E5FF"
      ></rect>
      <path
        d="M7.00013 14.6667L7.00013 10.1666C7.00013 9.33822 7.6717 8.66666 8.50011 8.66666V8.66666C9.32854 8.66666 10.0001 7.99507 10.0001 7.16664L10 5.33332M7.00013 14.6667L8.66689 12.9999M7.00013 14.6667L5.33337 12.9999"
        stroke="#407FF2"
        strokeLinecap="round"
        strokeLinejoin="round"
      ></path>
      <path
        d="M12.9999 14.6667L12.9999 10.1666C12.9999 9.33822 12.3283 8.66666 11.4999 8.66666V8.66666C10.6715 8.66666 9.99988 7.99507 9.99991 7.16664L9.99996 5.33332M12.9999 14.6667L11.3331 12.9999M12.9999 14.6667L14.6666 12.9999"
        stroke="#407FF2"
        strokeLinecap="round"
        strokeLinejoin="round"
      ></path>
    </svg>
  );
}

export function SequenceIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="0.5"
        y="0.5"
        width="19"
        height="19"
        rx="5.5"
        fill="#E5EEFF"
      ></rect>
      <rect
        x="0.5"
        y="0.5"
        width="19"
        height="19"
        rx="5.5"
        stroke="#D6E5FF"
      ></rect>
      <path
        d="M8.25 9.99991L6.40553 5.90108C6.27818 5.61809 6.58774 5.33769 6.85679 5.49232L14.7 9.99991M8.25 9.99991L6.40553 14.0987C6.27818 14.3817 6.58774 14.6621 6.85679 14.5075L14.7 9.99991M8.25 9.99991H14.7"
        stroke="#407FF2"
        strokeLinecap="round"
        strokeLinejoin="round"
      ></path>
    </svg>
  );
}

const DATA = [
  {
    icon: <CashIcon />,
    title: "When Deal updated",
    label: "Deals",
    successLabel: "Triggered",
    description: "Triggers when a Deal's status is updated",
  },
  {
    icon: <SwitchIcon />,
    title: "Switch",
    label: "Condition",
    successLabel: "Completed",
    description: "Route to upsell or nurture",
  },
  {
    icon: <SequenceIcon />,
    title: "Enroll in Sequence",
    label: "Sequences",
    successLabel: "Completed",
    description: 'Enroll person in "Power user upsell"',
  },
  {
    icon: <SequenceIcon />,
    title: "Enroll in Sequence",
    label: "Sequences",
    successLabel: "Completed",
    description: 'Enroll person in "Nurture user upsell"',
  },
];

export function ProcessIllustration() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.5, once: true });

  return (
    <ProcessIllustrationContext.Provider value={isInView}>
      <div ref={containerRef} className="relative pl-16 pb-12 pt-16">
        <div className="absolute inset-0 h-full w-full bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="pointer-events-none grid grid-cols-[repeat(20,20px)]">
          <ArrowToSwitch delay={1.2} />
          <ArrowToUpsell delay={3.1} />
          <ArrowToNurture />
          <Target delay={5} />
          <ProcessIllustrationCard
            className="col-start-2 z-10 w-[280px]"
            data={DATA[0]}
            showTrigger
          >
            <svg
              className="absolute top-0 left-0 shadow-md"
              width={280}
              height={80}
              viewBox="0 0 280 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M140 0.5 L272 0.5 C279.5 0.5 279.5 8 279.5 8 L279.5 72.3921 C279.5 78.5 272.5 79.5 272.5 79.5 L7.5 79.5 C0.5 79.5 0.5 72.5 0.5 72.5 L0.5 8 L0.5 0.5 L140 0.5 Z"
                className="fill-background stroke-gray-200"
              />
              <CardBorderPath d="M140 0.5 L272 0.5 C279.5 0.5 279.5 8 279.5 8 L279.5 72.3921 C279.5 78.5 272.5 79.5 272.5 79.5 L7.5 79.5 C0.5 79.5 0.5 72.5 0.5 72.5 L0.5 8 L0.5 0.5 L140 0.5 Z" />
            </svg>
          </ProcessIllustrationCard>
          <ProcessIllustrationCard
            className="col-start-8 row-start-3 w-[240px]"
            data={DATA[1]}
            delay={1.9}
          >
            <svg
              className="absolute top-0 left-0 shadow-md"
              width={240}
              height={80}
              viewBox="0 0 240 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M120 0.5 L232 0.5 C239.5 0.5 239.5 8 239.5 8 L239.5 72.3921 C239.5 78.5 232.5 79.5 232.5 79.5 L7.5 79.5 C0.5 79.5 0.5 72.5 0.5 72.5 L0.5 8 C0.5 1 7.5 0.5 7.5 0.5 L120 0.5 Z"
                className="fill-background stroke-gray-200"
              />
              <CardBorderPath
                d="M120 0.5 L232 0.5 C239.5 0.5 239.5 8 239.5 8 L239.5 72.3921 C239.5 78.5 232.5 79.5 232.5 79.5 L7.5 79.5 C0.5 79.5 0.5 72.5 0.5 72.5 L0.5 8 C0.5 1 7.5 0.5 7.5 0.5 L120 0.5 Z"
                delay={1.9}
              />
            </svg>
          </ProcessIllustrationCard>
          <ProcessIllustrationCard
            className="relative -left-1.5 col-start-1 row-start-5 w-[252px]"
            data={DATA[2]}
            delay={3.8}
          >
            <svg
              className="absolute top-0 left-0 shadow-md"
              width={252}
              height={80}
              viewBox="0 0 252 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M126 0.5 L244 0.5 C251.5 0.5 251.5 8 251.5 8 L251.5 72.3921 C251.5 78.5 244.5 79.5 244.5 79.5 L7.5 79.5 C0.5 79.5 0.5 72.5 0.5 72.5 L0.5 8 C0.5 1 7.5 0.5 7.5 0.5 L126 0.5 Z"
                className="fill-background stroke-gray-200"
              />
              <CardBorderPath
                d="M126 0.5 L244 0.5 C251.5 0.5 251.5 8 251.5 8 L251.5 72.3921 C251.5 78.5 244.5 79.5 244.5 79.5 L7.5 79.5 C0.5 79.5 0.5 72.5 0.5 72.5 L0.5 8 C0.5 1 7.5 0.5 7.5 0.5 L126 0.5 Z"
                delay={3.8}
              />
            </svg>
          </ProcessIllustrationCard>
          <ProcessIllustrationCard
            className="relative left-3 col-start-14 row-start-5 w-[252px]"
            data={DATA[3]}
            disabled
          >
            <svg
              className="absolute top-0 left-0 shadow-md"
              width={252}
              height={80}
              viewBox="0 0 252 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M126 0.5 L244 0.5 C251.5 0.5 251.5 8 251.5 8 L251.5 72.3921 C251.5 78.5 244.5 79.5 244.5 79.5 L7.5 79.5 C0.5 79.5 0.5 72.5 0.5 72.5 L0.5 8 C0.5 1 7.5 0.5 7.5 0.5 L126 0.5 Z"
                className="fill-background stroke-gray-200"
              />
            </svg>
          </ProcessIllustrationCard>
        </div>
      </div>
    </ProcessIllustrationContext.Provider>
  );
}

function CardBorderPath({ d, delay = 0 }: { d: string; delay?: number }) {
  const active = useProcessActive();

  return (
    <motion.path
      d={d}
      className="stroke-green-500"
      pathLength={1}
      strokeDasharray={`0px 1px`}
      strokeDashoffset={0}
      animate={
        active
          ? { strokeDasharray: `1.01px 1px` }
          : { strokeDasharray: `0px 1px` }
      }
      transition={{
        delay,
        duration: 1,
        ease: "easeInOut",
      }}
    />
  );
}

function ProcessIllustrationCard({
  className,
  data,
  children,
  showTrigger = false,
  disabled = false,
  delay = 0,
}: {
  className?: string;
  data: (typeof DATA)[number];
  children?: React.ReactNode;
  showTrigger?: boolean;
  disabled?: boolean;
  delay?: number;
}) {
  const active = useProcessActive();

  return (
    <div className={cn("relative", className)}>
      {!disabled && (
        <motion.div
          className="absolute right-0 flex -translate-z-1"
          style={{
            filter: "blur(8px)",
            opacity: 0,
            transform: "none",
          }}
          transition={{
            delay: delay + 1,
            duration: 0.2,
            ease: "linear",
          }}
          animate={
            active
              ? {
                  filter: ["blur(8px)", "blur(8px)", "blur(0px)"],
                  opacity: [0, 1, 1],
                  top: -24,
                }
              : {
                  filter: "blur(8px)",
                  opacity: 0,
                  top: -24,
                }
          }
        >
          <div className="home-bento-1a-module__WaRH-a__homeBento1ATextCaption flex h-5 items-center justify-center gap-1 rounded-md border border-[#C7F4D3] bg-[#DDF9E4] px-1.5 py-px pr-1.5 pl-1 text-nowrap">
            <svg width="12" height="12" fill="none">
              <path
                d="M3 5.727 3.742 6.9c.442.699.663 1.048.947 1.17a1 1 0 0 0 .778.007c.286-.118.512-.464.965-1.156L9 3"
                stroke="#0B935D"
                stroke-linecap="round"
                stroke-linejoin="round"
              ></path>
            </svg>
            <p className="text-xs text-[#0B935D]">{data.successLabel}</p>
          </div>
        </motion.div>
      )}
      <div
        className={cn(
          "relative h-[80px] rounded-md rounded-tl-none p-3",
          disabled && "opacity-50",
        )}
      >
        {children}
        {showTrigger && (
          <div className="absolute bottom-full left-0 flex items-center gap-x-1 rounded-t-[10px] border-x border-t border-[#E6E7EA] bg-[#FBFBFB] pt-[3px] pr-2 pb-1 pl-[7px]">
            <svg width="12" height="12" fill="none">
              <circle cx="6" cy="6" r=".75" fill="#75777C"></circle>
              <circle
                cx="6"
                cy="6"
                r="5"
                stroke="#75777C"
                stroke-width="1.1"
                stroke-linecap="round"
                stroke-linejoin="round"
              ></circle>
              <circle
                cx="6"
                cy="6"
                r="2.5"
                stroke="#75777C"
                stroke-width="1.1"
                stroke-linecap="round"
                stroke-linejoin="round"
              ></circle>
            </svg>
            <span className="text-xs leading-4 font-medium tracking-normal text-[#75777C]">
              Trigger
            </span>
          </div>
        )}
        <div className="absolute top-0 right-0 left-0 p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              {data.icon}
              <p className="text-[14px] leading-[20px] font-medium tracking-[-0.02em] whitespace-nowrap">
                {data.title}
              </p>
            </div>
            <div className="flex h-[20px] items-center justify-center rounded-full bg-muted px-1.5 py-px text-base text-muted-foreground">
              <span className="text-xs leading-none">{data.label}</span>
            </div>
          </div>
          <hr className="mt-2.5 mb-[7px] border-[#E6E7EA]" />
          <p className="text-xs text-muted-foreground">{data.description}</p>
        </div>
        <motion.div
          className="absolute bottom-0 left-1/2 size-[10px] -translate-x-1/2 translate-y-1/2 rounded-full border border-blue-500 bg-background"
          animate={{
            borderColor:
              active && !disabled ? "#0FC27B" : "oklch(62.3% 0.214 259.815)",
          }}
          transition={{
            delay: delay + 0.5,
            duration: 0,
          }}
        />
      </div>
    </div>
  );
}

function ArrowToSwitch({ delay = 0 }: { delay?: number }) {
  const active = useProcessActive();

  return (
    <svg
      className="col-start-9 z-10 row-start-2 -ml-px"
      width="107"
      height="102"
      viewBox="0 0 107 102"
      fill="none"
    >
      <path
        d="M1 1L0.999999 31C0.999998 42.0457 9.9543 51 21 51L81 51C92.0457 51 101 59.9543 101 71L101 101"
        stroke="#D1D3D6"
        stroke-linecap="round"
        stroke-linejoin="round"
      ></path>
      <motion.path
        d="M1 1L0.999999 31C0.999998 42.0457 9.9543 51 21 51L81 51C92.0457 51 101 59.9543 101 71L101 101"
        stroke="#54D490"
        stroke-linecap="round"
        stroke-linejoin="round"
        pathLength="1"
        stroke-dashoffset="0px"
        initial={{
          strokeDasharray: "0px 1px",
        }}
        animate={
          active
            ? { strokeDasharray: "1px 1px" }
            : { strokeDasharray: "0px 1px" }
        }
        transition={{
          delay,
          duration: 0.5,
          ease: "easeInOut",
        }}
      />
      <path
        d="M 101 101 L96 96"
        stroke="#D1D3D6"
        stroke-linecap="round"
        stroke-linejoin="round"
      ></path>
      <path
        d="M 101 101 L 106 96"
        stroke="#D1D3D6"
        stroke-linecap="round"
        stroke-linejoin="round"
      ></path>
      <motion.path
        d="M 101 101 L96 96"
        stroke="#0FC27B"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength="1"
        strokeDashoffset="0px"
        strokeDasharray="1px 1px"
        initial={{
          strokeDasharray: "0px 1px",
        }}
        animate={
          active
            ? { strokeDasharray: "1px 1px" }
            : { strokeDasharray: "0px 1px" }
        }
        transition={{
          delay: delay + 0.5,
          duration: 0.2,
          ease: "easeInOut",
        }}
      />
      <motion.path
        d="M 101 101 L 106 96"
        stroke="#0FC27B"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength="1"
        strokeDashoffset="0px"
        strokeDasharray="1px 1px"
        initial={{
          strokeDasharray: "0px 1px",
        }}
        animate={
          active
            ? { strokeDasharray: "1px 1px" }
            : { strokeDasharray: "0px 1px" }
        }
        transition={{
          delay: delay + 0.5,
          duration: 0.2,
          ease: "easeInOut",
        }}
      />
    </svg>
  );
}

function ArrowToUpsell({ delay = 0 }: { delay?: number }) {
  const active = useProcessActive();

  return (
    <div className="relative col-span-7 col-start-7 row-start-4 -ml-[6px]">
      <svg width="147" height="102" viewBox="0 0 147 102" fill="none">
        <path
          d="M146 1L146 31C146 42.0457 137.046 51 126 51L26 51C14.9543 51 6 59.9543 6 71L6 101"
          stroke="#D1D3D6"
          stroke-linecap="round"
          stroke-linejoin="round"
        ></path>
        <motion.path
          d="M146 1L146 31C146 42.0457 137.046 51 126 51L26 51C14.9543 51 6 59.9543 6 71L6 101"
          stroke="#54D490"
          stroke-linecap="round"
          stroke-linejoin="round"
          pathLength="1"
          stroke-dashoffset="0px"
          stroke-dasharray="1px 1px"
          initial={{
            strokeDasharray: "0px 1px",
          }}
          animate={
            active
              ? { strokeDasharray: "1px 1px" }
              : { strokeDasharray: "0px 1px" }
          }
          transition={{
            delay: delay,
            duration: 0.5,
            ease: "easeInOut",
          }}
        />
        <path
          d="M 6 101L 11 96"
          stroke="#D1D3D6"
          stroke-linecap="round"
          stroke-linejoin="round"
        ></path>
        <path
          d="M 6 101 L1 96"
          stroke="#D1D3D6"
          stroke-linecap="round"
          stroke-linejoin="round"
        ></path>
        <motion.path
          d="M 6 101L 11 96"
          stroke="#54D490"
          stroke-linecap="round"
          stroke-linejoin="round"
          pathLength="1"
          stroke-dashoffset="0px"
          stroke-dasharray="1px 1px"
          initial={{
            strokeDasharray: "0px 1px",
          }}
          animate={
            active
              ? { strokeDasharray: "1px 1px" }
              : { strokeDasharray: "0px 1px" }
          }
          transition={{
            delay: delay + 0.5,
            duration: 0.2,
            ease: "easeInOut",
          }}
        />
        <motion.path
          d="M 6 101 L1 96"
          stroke="#54D490"
          stroke-linecap="round"
          stroke-linejoin="round"
          pathLength="1"
          stroke-dashoffset="0px"
          stroke-dasharray="1px 1px"
          initial={{
            strokeDasharray: "0px 1px",
          }}
          animate={
            active
              ? { strokeDasharray: "1px 1px" }
              : { strokeDasharray: "0px 1px" }
          }
          transition={{
            delay: delay + 0.5,
            duration: 0.2,
            ease: "easeInOut",
          }}
        />
      </svg>
      <motion.div
        className="absolute top-1/2 left-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center rounded-lg border bg-background px-1.5 py-px text-xs font-normal text-nowrap text-gray-500 transition-colors ease-out"
        animate={
          active
            ? {
                borderColor: "#54D490",
                color: "#0B935D",
              }
            : {
                borderColor: "var(--border)",
                color: "oklch(55.1% 0.027 264.364)",
              }
        }
        transition={{
          delay: delay + 0.25,
          duration: 0.5,
          ease: "easeInOut",
        }}
      >
        Upsell
      </motion.div>
    </div>
  );
}

function ArrowToNurture() {
  return (
    <div
      className="relative col-span-7 col-start-14 row-start-4 -ml-px opacity-50 transition-opacity ease-in"
      style={{ transitionDuration: "0.375s" }}
    >
      <svg width="147" height="102" viewBox="0 0 147 102" fill="none">
        <path
          d="M1 1L0.999999 31C0.999998 42.0457 9.9543 51 21 51L121 51C132.046 51 141 59.9543 141 71L141 101"
          stroke="#D1D3D6"
          stroke-linecap="round"
          stroke-linejoin="round"
        ></path>
        <path
          d="M136 96L141 101L146 96"
          stroke="#D1D3D6"
          stroke-linecap="round"
          stroke-linejoin="round"
        ></path>
      </svg>
      <div className="absolute top-1/2 left-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 items-center rounded-lg border border-[#EEEFF1] bg-[#F4F5F6] px-1.5 py-px text-xs font-normal text-nowrap text-[#5C5E63]">
        Nurture
      </div>
    </div>
  );
}

function Target({ delay = 0 }: { delay?: number }) {
  const active = useProcessActive();

  return (
    <div className="col-span-4 col-start-7 row-start-8 translate-x-[calc(-50%-0.5px)]">
      <motion.svg
        opacity={0}
        animate={active ? { opacity: 1 } : { opacity: 0 }}
        transition={{
          delay,
          duration: 0.2,
          ease: "easeInOut",
        }}
        width="80"
        height="93"
        viewBox="0 0 80 93"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M40.5 1L40.5 24L40.5 47"
          stroke="#E6E7EA"
          stroke-linecap="square"
          stroke-linejoin="round"
          pathLength="1"
          stroke-dashoffset="0px"
          stroke-dasharray="1px 1px"
        ></path>
        <g opacity="1">
          <rect
            x="26.5"
            y="47"
            width="28"
            height="28"
            rx="14"
            fill="#266DF0"
            opacity="0.5"
          ></rect>
          <rect
            x="27"
            y="47.5"
            width="27"
            height="27"
            rx="13.5"
            stroke="#232529"
            stroke-opacity="0.1"
          ></rect>
          <path
            d="M40.5 57.5L40.5 64.5"
            stroke="white"
            stroke-width="1.2"
            stroke-linecap="round"
            stroke-linejoin="round"
          ></path>
          <path
            d="M44 61L37 61"
            stroke="white"
            stroke-width="1.2"
            stroke-linecap="round"
            stroke-linejoin="round"
          ></path>
          <g>
            <circle
              cx="40"
              cy="61"
              r="32"
              fill="#266DF0"
              opacity="0.05"
            ></circle>
            <circle
              cx="40"
              cy="61"
              r="21.1692"
              fill="#266DF0"
              opacity="0.15"
            ></circle>
          </g>
        </g>
      </motion.svg>
    </div>
  );
}
