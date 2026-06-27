"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Container } from "@/app/components/Container";
import { Reveal } from "@/app/components/Reveal";
import {
  IconTwoEyes,
  IconChart,
  IconCycle,
  IconShield,
} from "@/app/components/BrandIcons";

const PRINCIPLES = [
  {
    title: "CX Excellence",
    Icon: IconTwoEyes,
    desc:
      "AI filters the 70% of queries that don't need a human. The 30% that decides whether the customer stays goes to a person, fast.",
  },
  {
    title: "Growth Acceleration",
    Icon: IconChart,
    desc:
      "Hand the heavy lift to our delivery hubs so your in-house team focuses on growth. Engagements priced to the outcome, not the headcount.",
  },
  {
    title: "Agile Operations",
    Icon: IconCycle,
    desc:
      "Two hubs, 200+ people, one delivery standard. Flex up for seasonal volume, flex down without termination friction.",
  },
  {
    title: "Digital Resilience",
    Icon: IconShield,
    desc:
      "Climate, compliance and infrastructure risk handled by software. Resilience360 ships TCFD/TNFD disclosure in ~14 hours, not months.",
  },
];

export function HowWeDeliver() {
  return (
    <section
      id="how"
      aria-labelledby="how-heading"
      className="relative bg-paper py-20 md:py-32"
    >
      <Container>
        {/* Centered title with cyan underline — matches the live site's section header treatment. */}
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="how-heading"
              className="font-extrabold leading-[1.05] tracking-[-0.02em] text-accent"
              style={{ fontSize: "var(--text-huge)" }}
            >
              Reimagining Enterprise Success with Bencos 360
            </h2>
            <div className="mx-auto mt-6 h-[3px] w-20 rounded-full bg-accent" />
          </div>
        </Reveal>

        {/* 2×2 grid of icon-in-circle tiles. Each tile reveals the substance on hover/tap. */}
        <ul className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 md:mt-24 md:gap-x-16 md:gap-y-20">
          {PRINCIPLES.map(({ title, Icon, desc }, i) => (
            <PrincipleTile key={title} title={title} Icon={Icon} desc={desc} delay={i * 110} />
          ))}
        </ul>
      </Container>
    </section>
  );
}

function PrincipleTile({
  title,
  Icon,
  desc,
  delay,
}: {
  title: string;
  Icon: (props: { className?: string; strokeWidth?: number }) => React.ReactNode;
  desc: string;
  delay: number;
}) {
  const [hover, setHover] = useState(false);
  const reduce = useReducedMotion();

  return (
    <Reveal delay={delay}>
      <li
        className="group flex flex-col items-center text-center"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        tabIndex={0}
      >
        {/* Icon in a cyan-bordered circle — the live site's signature pattern, made premium. */}
        <motion.div
          animate={reduce ? {} : { scale: hover ? 1.06 : 1, rotate: hover ? 4 : 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className={[
            "relative flex h-28 w-28 items-center justify-center rounded-full border-2 transition-colors duration-500 md:h-32 md:w-32",
            hover ? "border-accent bg-accent/5 text-accent" : "border-accent/60 text-accent",
          ].join(" ")}
        >
          <Icon className="h-12 w-12 md:h-14 md:w-14" strokeWidth={1.5} />

          {/* Soft glow on hover */}
          {!reduce && (
            <motion.span
              aria-hidden
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: hover ? 1 : 0, scale: hover ? 1.05 : 0.95 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 rounded-full"
              style={{ boxShadow: "0 0 36px 4px rgba(18,152,207,0.35)" }}
            />
          )}
        </motion.div>

        {/* Label */}
        <h3
          className="mt-8 font-extrabold tracking-[-0.02em] text-ink transition-colors duration-300 group-hover:text-accent md:mt-10"
          style={{ fontSize: "clamp(1.25rem, 1.6vw, 1.5rem)" }}
        >
          {title}
        </h3>

        {/* Description — desktop reveals on hover, mobile always shows. */}
        <p className="mt-3 block max-w-xs text-[14px] leading-relaxed text-ink/65 md:hidden">
          {desc}
        </p>
        <div className="hidden md:block">
          <AnimatePresence initial={false}>
            {hover && (
              <motion.p
                key="desc"
                initial={reduce ? { opacity: 0 } : { opacity: 0, height: 0, marginTop: 0 }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, height: "auto", marginTop: 12 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-xs overflow-hidden text-[14px] leading-relaxed text-ink/65"
              >
                {desc}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </li>
    </Reveal>
  );
}
