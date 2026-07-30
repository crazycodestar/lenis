import { motion } from "motion/react";
import { useEffect, useState } from "react";

const profiles = ["Admin", "Sales Rep", "User", "Guest"] as const;

function getPosition(index: number, length: number) {
  return Math.floor(length / 2) - index;
}

function getOpacityIndex(index: number, length: number) {
  const x = Math.abs(getPosition(index, length));
  const y = (-3 * Math.pow(x, 2) + 5) / 5;
  return Math.max(0, Math.min(1, y));
}

function UserAvatar() {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="size-full p-7 text-muted-foreground"
      aria-hidden
    >
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeLinejoin="round"
        d="M22.82,20.55l-.63-.18c-1.06-.29-1.79-.51-1.91-1.75,2.83-3,2.79-5.67,2.73-8.47,0-.38,0-.76,0-1.15a7.1,7.1,0,0,0-7-7A7.1,7.1,0,0,0,9,9c0,.39,0,.77,0,1.15-.06,2.8-.1,5.45,2.73,8.47-.12,1.24-.85,1.46-1.91,1.75l-.63.18C5.61,21.74,2,25,2,29a1,1,0,0,0,2,0c0-3,3-5.61,5.82-6.55.16-.06.34-.1.52-.15A4.11,4.11,0,0,0,13.45,20a5.4,5.4,0,0,0,5.1,0,4.11,4.11,0,0,0,3.11,2.35c.18.05.36.09.52.15C25,23.39,28,26,28,29a1,1,0,0,0,2,0C30,25,26.39,21.74,22.82,20.55Zm-9.36-3C10.9,15,10.94,12.86,11,10.18,11,9.8,11,9.4,11,9A5,5,0,0,1,21,9c0,.4,0,.8,0,1.18,0,2.68.09,4.8-2.47,7.36A3.58,3.58,0,0,1,13.46,17.54Z"
      />
    </svg>
  );
}

export function RoleBasedAccessIllustration() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setOffset((prev) => prev + 1);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const spacing = 150;

  return (
    <div className="grid grid-cols-1 grid-rows-1 h-full relative mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent_100%)]">
      {profiles.map((profile, baseIndex) => {
        const index = (baseIndex + offset) % profiles.length;

        return (
          <motion.div
            key={profile}
            initial={{
              x: getPosition(baseIndex, profiles.length) * spacing,
              opacity: getOpacityIndex(baseIndex, profiles.length),
              scale: getOpacityIndex(baseIndex, profiles.length),
            }}
            animate={{
              x: getPosition(index, profiles.length) * spacing,
              opacity: getOpacityIndex(index, profiles.length),
              scale: getOpacityIndex(index, profiles.length),
            }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 23,
              bounce: 0,
            }}
            className="col-start-1 row-start-1 h-fit my-auto mx-auto"
          >
            <div className="border border-foreground/30 rounded-md p-2">
              <div className="border border-foreground/30 rounded-sm h-[150px] w-[150px] overflow-hidden">
                <UserAvatar />
              </div>
              <div className="flex flex-col pt-2">
                <h3 className="text-muted-foreground">{profile}</h3>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
