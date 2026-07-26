import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { Section, SectionContent } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

const digits = ["4", "0", "4"] as const;

export function NotFound() {
  const reduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 80, damping: 20, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 80, damping: 20, mass: 0.4 });

  const digitShiftX = useTransform(x, [-0.5, 0.5], [-18, 18]);
  const digitShiftY = useTransform(y, [-0.5, 0.5], [-12, 12]);
  const glowX = useTransform(x, [-0.5, 0.5], [35, 65]);
  const glowY = useTransform(y, [-0.5, 0.5], [30, 70]);
  const glowBackground = useMotionTemplate`radial-gradient(circle at ${glowX}% ${glowY}%, oklch(0.76055 0.256262 142.0685 / 0.14), transparent 55%)`;

  useEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;

    const stage = stageRef.current;
    if (!stage) return;

    const onMove = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      rawX.set(nx);
      rawY.set(ny);
    };

    const onLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };

    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
    return () => {
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
    };
  }, [rawX, rawY, reduceMotion]);

  return (
    <Section className="border-b">
      <SectionContent className="relative flex min-h-[calc(100svh-3.5rem)] flex-col items-center justify-center overflow-hidden px-6 py-24">
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: glowBackground }}
        />

        <div
          ref={stageRef}
          className="relative z-10 flex w-full max-w-3xl flex-col items-center text-center"
        >
          <motion.p
            className="mb-8 text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            Signal lost
          </motion.p>

          <div className="relative mb-10 select-none" aria-hidden={!ready}>
            <motion.div
              className="relative flex items-baseline justify-center gap-1 sm:gap-2"
              style={
                reduceMotion ? undefined : { x: digitShiftX, y: digitShiftY }
              }
            >
              {digits.map((digit, index) => (
                <Digit
                  key={`${digit}-${index}`}
                  digit={digit}
                  index={index}
                  reduceMotion={!!reduceMotion}
                />
              ))}
            </motion.div>

            {!reduceMotion && (
              <>
                <OrbitingScout />
                <RouteTrace />
              </>
            )}
          </div>

          <h1 className="sr-only">Page not found</h1>

          <motion.p
            className="mb-3 max-w-md text-2xl font-medium tracking-normal text-pretty text-foreground sm:text-3xl"
            initial={
              reduceMotion
                ? false
                : { opacity: 0, filter: "blur(8px)", y: 12 }
            }
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{
              duration: 0.8,
              delay: reduceMotion ? 0 : 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            This page went cold.
          </motion.p>

          <motion.p
            className="mb-10 max-w-md text-lg text-muted-foreground"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: reduceMotion ? 0 : 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            The lead you were chasing doesn&apos;t live here. Head home, or tell
            us what you were looking for.
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center justify-center gap-3"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: reduceMotion ? 0 : 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Button
              className="h-9 px-5"
              nativeButton={false}
              render={<Link to="/" />}
            >
              <ArrowLeftIcon data-icon="inline-start" />
              Back home
            </Button>
            <Button
              variant="outline"
              className="h-9 px-5"
              nativeButton={false}
              render={<Link to="/contact" />}
            >
              Contact us
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          </motion.div>
        </div>
      </SectionContent>
    </Section>
  );
}

function Digit({
  digit,
  index,
  reduceMotion,
}: {
  digit: string;
  index: number;
  reduceMotion: boolean;
}) {
  return (
    <motion.span
      className="relative inline-block font-medium text-[clamp(5.5rem,22vw,11rem)] leading-none tracking-tight text-foreground"
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 40, filter: "blur(14px)", scale: 0.92 }
      }
      animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
      transition={{
        duration: reduceMotion ? 0 : 0.75,
        delay: reduceMotion ? 0 : index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <motion.span
        className="inline-block"
        animate={
          reduceMotion
            ? undefined
            : { y: [0, index % 2 === 0 ? -8 : 6, 0] }
        }
        transition={
          reduceMotion
            ? undefined
            : {
                duration: 4.5 + index * 0.4,
                delay: 0.9 + index * 0.15,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
      >
        {digit}
      </motion.span>
      {digit === "0" && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-[18%] rounded-full border border-border/70"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.55, scale: 1 }}
          transition={{
            delay: reduceMotion ? 0 : 0.8,
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      )}
    </motion.span>
  );
}

function OrbitingScout() {
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute top-1/2 left-1/2 size-[min(70vw,22rem)] -translate-x-1/2 -translate-y-1/2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 0.8 }}
    >
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute top-0 left-1/2 size-2 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_16px_oklch(0.76055_0.256262_142.0685_/_0.55)]" />
      </motion.div>
      <motion.div
        className="absolute inset-[12%] rounded-full border border-dashed border-border/80"
        animate={{ rotate: -360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      />
    </motion.div>
  );
}

function RouteTrace() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute -bottom-6 left-1/2 h-10 w-[min(90%,28rem)] -translate-x-1/2 overflow-visible text-border"
      viewBox="0 0 400 40"
      fill="none"
    >
      <motion.path
        d="M8 28 C 80 8, 140 36, 200 20 S 320 4, 392 24"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="6 8"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{
          pathLength: {
            duration: 1.8,
            delay: 0.7,
            ease: [0.22, 1, 0.36, 1],
          },
          opacity: { duration: 0.4, delay: 0.7 },
        }}
      />
      <circle r="3.5" fill="oklch(0.76055 0.256262 142.0685)">
        <animateMotion
          dur="3.2s"
          begin="1.1s"
          repeatCount="indefinite"
          path="M8 28 C 80 8, 140 36, 200 20 S 320 4, 392 24"
          keyPoints="0;1;0"
          keyTimes="0;0.55;1"
          calcMode="spline"
          keySplines="0.4 0 0.2 1; 0.4 0 0.2 1"
        />
      </circle>
    </svg>
  );
}
