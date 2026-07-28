import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { LeadCard, type Profile } from "./lead-card";

const profiles: Profile[] = [
  {
    name: "Samson Emberson",
    company: "Vercel",
    domain: "vercel.com",
    email: "samson@vercel.com",
    title: "Lead Sales Executive",
    location: "Brooklyn, NY",
    files: 5,
    age: "3d",
    initial: "S",
    color: "bg-rose-500",
  },
  {
    name: "Priya Shah",
    company: "Stripe",
    domain: "stripe.com",
    email: "priya@stripe.com",
    title: "Revenue Operations Lead",
    location: "San Francisco, CA",
    files: 8,
    age: "1d",
    initial: "P",
    color: "bg-orange-500",
  },
  {
    name: "Marcus Hale",
    company: "Notion",
    domain: "notion.so",
    email: "marcus@notion.so",
    title: "Head of Partnerships",
    location: "Austin, TX",
    files: 3,
    age: "5d",
    initial: "M",
    color: "bg-amber-500",
  },
  {
    name: "Sofia Reyes",
    company: "Figma",
    domain: "figma.com",
    email: "sofia@figma.com",
    title: "Enterprise AE",
    location: "Los Angeles, CA",
    files: 12,
    age: "2d",
    initial: "S",
    color: "bg-lime-500",
  },
  {
    name: "Jordan Lee",
    company: "Linear",
    domain: "linear.app",
    email: "jordan@linear.app",
    title: "GTM Lead",
    location: "Seattle, WA",
    files: 4,
    age: "6h",
    initial: "J",
    color: "bg-emerald-500",
  },
  {
    name: "Amina Okonkwo",
    company: "Intercom",
    domain: "intercom.com",
    email: "amina@intercom.com",
    title: "Customer Success Manager",
    location: "Chicago, IL",
    files: 7,
    age: "4d",
    initial: "A",
    color: "bg-cyan-500",
  },
  {
    name: "Ethan Brooks",
    company: "Slack",
    domain: "slack.com",
    email: "ethan@slack.com",
    title: "Sales Development Rep",
    location: "Denver, CO",
    files: 2,
    age: "1w",
    initial: "E",
    color: "bg-sky-500",
  },
  {
    name: "Lena Park",
    company: "GitHub",
    domain: "github.com",
    email: "lena@github.com",
    title: "Solutions Architect",
    location: "Boston, MA",
    files: 9,
    age: "12h",
    initial: "L",
    color: "bg-violet-500",
  },
  {
    name: "Noah Patel",
    company: "Retool",
    domain: "retool.com",
    email: "noah@retool.com",
    title: "Account Executive",
    location: "Miami, FL",
    files: 6,
    age: "2d",
    initial: "N",
    color: "bg-fuchsia-500",
  },
];

function getPosition(index: number, length: number) {
  return Math.floor(length / 2) - index;
}

function getZIndex(index: number, length: number) {
  return Math.floor(length / 2) - Math.abs(getPosition(index, length));
}

function getOpacityIndex(index: number, length: number) {
  const x = Math.abs(getPosition(index, length));
  const y = (-3 * Math.pow(x, 2) + 5) / 5;
  return Math.max(0, Math.min(1, y));
}

export function LeadVerticalCarousel() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setOffset((prev) => prev + 1);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const spacing = 200;

  return (
    <div className="grid grid-cols-1 grid-rows-1 h-full relative mask-[linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent_100%)]">
      {profiles.map((profile, baseIndex) => {
        const index = (baseIndex + offset) % profiles.length;

        return (
          <motion.div
            key={profile.email}
            initial={{
              y: getPosition(baseIndex, profiles.length) * spacing,
              zIndex: getZIndex(baseIndex, profiles.length),
              opacity: getOpacityIndex(baseIndex, profiles.length),
            }}
            animate={{
              y: getPosition(index, profiles.length) * spacing,
              zIndex: getZIndex(index, profiles.length),
              opacity: getOpacityIndex(index, profiles.length),
            }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 23,
              bounce: 0,
            }}
            className="col-start-1 row-start-1 h-fit my-auto mx-auto"
            style={{
              scale: 0.9,
            }}
          >
            <LeadCard profile={profile} />
          </motion.div>
        );
      })}
    </div>
  );
}
