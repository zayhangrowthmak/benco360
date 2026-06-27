"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Container } from "@/app/components/Container";
import { Reveal } from "@/app/components/Reveal";
import { IconBank, IconDna, IconSignal, IconCap } from "@/app/components/BrandIcons";

const INDUSTRIES = [
  {
    name: "Banking, Financial Services & Insurance (BFSI)",
    short: "BFSI",
    services: ["BPO / CX (banking back-office)", "Collections & compliance"],
    products: ["Weeve (loan-collections SaaS)"],
    href: "#industries-bfsi",
    Icon: IconBank,
  },
  {
    name: "Healthcare & Life Sciences",
    short: "Healthcare",
    services: ["Genomic Lab Services (sample-to-report)"],
    products: ["Twine (NGS platform — clinical & research)"],
    href: "#industries-healthcare",
    Icon: IconDna,
  },
  {
    name: "Telecom & Technology",
    short: "Telecom",
    services: ["BPO / CX (omnichannel support)", "AI & Automation"],
    products: ["Resilience360 (infrastructure risk)"],
    href: "#industries-telecom",
    Icon: IconSignal,
  },
  {
    name: "Education & E-Learning",
    short: "Education",
    services: ["BPO / CX (learner support)"],
    products: ["Resilience360 (disaster-mgmt education)"],
    href: "#industries-education",
    Icon: IconCap,
  },
];

export function Industries() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="relative bg-cream py-20 md:py-32"
    >
      <Container>
        {/* Centered cyan title + underline — mirrors the live site treatment. */}
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="industries-heading"
              className="font-extrabold leading-[1.05] tracking-[-0.02em] text-accent"
              style={{ fontSize: "var(--text-huge)" }}
            >
              Industries We Serve
            </h2>
            <div className="mx-auto mt-6 h-[3px] w-20 rounded-full bg-accent" />
            <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-ink/70">
              Hover any card to see which Services we run and which Products we ship for that
              vertical — both eyes, every industry.
            </p>
          </div>
        </Reveal>

        {/* Cards — rounded cyan borders with floating icon chip on top. */}
        <ul className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 md:mt-20 md:gap-8 lg:grid-cols-4">
          {INDUSTRIES.map((ind, i) => (
            <IndustryCard key={ind.short} {...ind} delay={i * 110} />
          ))}
        </ul>
      </Container>
    </section>
  );
}

function IndustryCard({
  name,
  short,
  services,
  products,
  href,
  Icon,
  delay,
}: {
  name: string;
  short: string;
  services: string[];
  products: string[];
  href: string;
  Icon: (props: { className?: string; strokeWidth?: number }) => React.ReactNode;
  delay: number;
}) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <Reveal delay={delay}>
      <li
        className="group relative pt-9"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        tabIndex={0}
      >
        {/* Floating icon chip — sits on the top edge of the card */}
        <motion.div
          animate={reduce ? {} : { y: open ? -4 : 0, rotate: open ? -6 : 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className={[
            "absolute left-1/2 top-0 z-10 -translate-x-1/2 flex h-[68px] w-[68px] items-center justify-center rounded-full border-2 bg-paper transition-colors duration-500",
            open ? "border-accent text-accent" : "border-accent/60 text-accent",
          ].join(" ")}
        >
          <Icon className="h-8 w-8" strokeWidth={1.5} />
          {!reduce && (
            <motion.span
              aria-hidden
              initial={{ opacity: 0 }}
              animate={{ opacity: open ? 1 : 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 rounded-full"
              style={{ boxShadow: "0 0 22px 2px rgba(18,152,207,0.4)" }}
            />
          )}
        </motion.div>

        {/* The card itself — rounded cyan border, paper background */}
        <div
          className={[
            "relative flex min-h-[260px] flex-col items-center justify-center rounded-3xl border-2 bg-paper px-6 pt-12 pb-7 text-center transition-[border-color,box-shadow,background-color] duration-500 md:min-h-[280px]",
            open
              ? "border-accent shadow-[0_18px_44px_-22px_rgba(18,152,207,0.55)]"
              : "border-accent/45",
          ].join(" ")}
        >
          {/* Default content — industry name */}
          <AnimatePresence mode="wait" initial={false}>
            {!open ? (
              <motion.div
                key="name"
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center"
              >
                <h3
                  className="font-extrabold leading-[1.15] tracking-[-0.015em] text-ink"
                  style={{ fontSize: "clamp(1.05rem, 1.3vw, 1.25rem)" }}
                >
                  {name}
                </h3>
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-mute">
                  Hover to see what we do here
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="detail"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex w-full flex-col gap-4 text-left"
              >
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink">
                    Services we run
                  </p>
                  <ul className="mt-2 space-y-1 text-[13px] leading-snug text-ink/80">
                    {services.map((s) => (
                      <li key={s}>— {s}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                    Products we ship
                  </p>
                  <ul className="mt-2 space-y-1 text-[13px] leading-snug text-ink/80">
                    {products.map((p) => (
                      <li key={p}>— {p}</li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={href}
                  className="mt-auto inline-flex items-center gap-1 self-start text-[12px] font-medium text-accent underline decoration-accent decoration-2 underline-offset-4"
                >
                  See full page →
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </li>
    </Reveal>
  );
}
