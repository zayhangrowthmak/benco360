"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { Magnetic } from "@/app/components/Magnetic";

type Side = "left" | "right" | null;

/** The Two Eyes signature. Word-by-word headline reveal on mount, breathing seam, floating accent
 *  dot at the seam, cursor-aware tints split left/right, magnetic CTAs.
 *
 *  On mobile (< md): the split rotates 90° — Services is a left-aligned cream card,
 *  Products is a right-aligned paper card with an accent edge, and a horizontal seam
 *  with the same floating dot sits between them. */
export function Hero() {
  const [hover, setHover] = useState<Side>(null);
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    setMounted(true);
    const el = containerRef.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      setHover(x < rect.width / 2 ? "left" : "right");
    };
    const onLeave = () => setHover(null);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative isolate min-h-[92vh] w-full overflow-hidden bg-paper pt-16 md:pt-20"
      aria-label="Hero — From Operations to Outcomes. Human plus AI."
    >
      {/* Cursor-aware tints (desktop only — there's no cursor on touch). */}
      <motion.div
        aria-hidden
        className="absolute inset-y-0 left-0 hidden w-1/2 bg-cream md:block"
        initial={false}
        animate={{ opacity: reduce ? 0 : hover === "left" ? 1 : 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        aria-hidden
        className="absolute inset-y-0 right-0 hidden w-1/2 md:block"
        style={{ background: "linear-gradient(to left, rgba(18,152,207,0.10), rgba(18,152,207,0))" }}
        initial={false}
        animate={{ opacity: reduce ? 0 : hover === "right" ? 1 : 0 }}
        transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
      />

      {/* Vertical seam — desktop only. */}
      <div aria-hidden className="seam absolute inset-y-0 left-1/2 hidden w-px md:block" />

      {/* Floating accent dot — center of the desktop seam. */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 hidden md:block"
        style={{ transform: "translate(-50%, -50%)" }}
      >
        <div className="dot-float">
          <span className="block h-3 w-3 rounded-full bg-accent shadow-[0_0_22px_4px_rgba(18,152,207,0.55)]" />
        </div>
      </div>

      <div className="relative mx-auto flex min-h-[calc(92vh-4rem)] max-w-[110rem] flex-col px-6 pb-10 md:px-10 lg:px-14">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 text-[12px] font-medium uppercase tracking-[0.18em] text-mute md:mt-6"
        >
          <span className="text-ink">Bencos 360</span> — two eyes, one company
        </motion.p>

        {/* Headline — each line is a .word-rise so the children stagger in on mount. */}
        <h1
          className="mt-3 font-extrabold leading-[0.9] tracking-[-0.035em] text-ink md:mt-5"
          style={{ fontSize: "var(--text-mega)" }}
        >
          <span className="word-rise block" aria-label="From">
            <span style={{ animationDelay: "120ms" }}>From</span>
          </span>
          <span className="word-rise block" aria-label="Operations">
            <Operations active={hover === "left"} delay={240} />
          </span>
          <span className="word-rise block" aria-label="to Outcomes.">
            <span style={{ animationDelay: "390ms" }}>to{" "}</span>
            <Outcomes active={hover === "right"} delay={500} />
            <span style={{ animationDelay: "590ms" }}>.</span>
          </span>
          <span className="word-rise block text-mute/70" aria-label="Human + AI">
            <span style={{ animationDelay: "720ms" }}>Human{" "}</span>
            <span className="text-accent" style={{ animationDelay: "820ms" }}>+</span>
            <span style={{ animationDelay: "910ms" }}>{" "}AI.</span>
          </span>
        </h1>

        {/* Two halves below the headline.
            DESKTOP: side-by-side grid, no card backgrounds — the page-level seam does the work.
            MOBILE: stacked tonal cards (cream | paper) separated by a horizontal seam with
                    the floating dot at its center, asymmetric alignment to echo the desktop mirror. */}
        <div className="mt-auto pt-14 md:pt-12">
          <div className="-mx-6 grid grid-cols-1 md:mx-0 md:grid-cols-2 md:gap-0">
            {/* Services half */}
            <div className="bg-cream px-6 pt-9 pb-10 md:bg-transparent md:p-0">
              <SideBlock
                side="left"
                eyebrow="Services"
                lede="Outsourced operations, run by our own 200+ team in Kolkata and Chennai."
                lines={["BPO / CX", "AI & Automation", "Genomic Lab Services"]}
                cta={{ label: "Explore Services", href: "#services" }}
                active={hover === "left"}
                mounted={mounted}
                delay={1.05}
              />
            </div>

            {/* Horizontal seam between the two halves — mobile only. */}
            <div className="relative md:hidden" aria-hidden>
              <div className="seam-h h-px w-full" />
              <span className="dot-float absolute left-1/2 top-1/2 block h-3 w-3 rounded-full bg-accent shadow-[0_0_22px_4px_rgba(18,152,207,0.55)]" />
            </div>

            {/* Products half */}
            <div className="relative bg-paper px-6 pt-10 pb-2 md:bg-transparent md:p-0">
              {/* Cyan edge — mobile only. Right side, vertical, fades. */}
              <span
                aria-hidden
                className="absolute right-0 top-0 h-full w-[2px] bg-gradient-to-b from-transparent via-accent/70 to-transparent md:hidden"
              />
              <SideBlock
                side="right"
                eyebrow="Products"
                lede="SaaS and AI products built in-house — and shipped to enterprises across three continents."
                lines={["Weeve", "Resilience360", "Twine"]}
                cta={{ label: "Explore Products", href: "#products" }}
                active={hover === "right"}
                mounted={mounted}
                delay={1.2}
              />
            </div>
          </div>
        </div>

        {/* Scroll hint — desktop only. */}
        <AnimatePresence>
          {mounted && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.7, duration: 0.6 }}
              exit={{ opacity: 0 }}
              className="pointer-events-none absolute inset-x-0 bottom-4 mx-auto hidden w-fit items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-mute md:flex"
              aria-hidden
            >
              <span>Scroll to see both eyes</span>
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              >
                ↓
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function Operations({ active, delay }: { active: boolean; delay: number }) {
  return (
    <span
      className="relative transition-[font-weight,letter-spacing] duration-500"
      style={{
        animationDelay: `${delay}ms`,
        fontWeight: active ? 900 : 800,
        letterSpacing: active ? "-0.04em" : "-0.035em",
      }}
    >
      Operations
    </span>
  );
}

function Outcomes({ active, delay }: { active: boolean; delay: number }) {
  return (
    <span
      className="italic transition-colors duration-500"
      style={{
        animationDelay: `${delay}ms`,
        color: active ? "var(--color-accent)" : undefined,
        fontWeight: 500,
      }}
    >
      Outcomes
    </span>
  );
}

function SideBlock({
  side,
  eyebrow,
  lede,
  lines,
  cta,
  active,
  mounted,
  delay,
}: {
  side: "left" | "right";
  eyebrow: string;
  lede: string;
  lines: string[];
  cta: { label: string; href: string };
  active: boolean;
  mounted: boolean;
  delay: number;
}) {
  const alignRight = side === "right";
  return (
    <motion.div
      initial={false}
      animate={mounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={[
        "flex flex-col gap-4 md:gap-5",
        // Mobile mirror — Services left-aligned, Products right-aligned to echo the desktop split.
        alignRight ? "items-end text-right md:items-end md:pl-12 md:text-right" : "items-start md:items-start md:pr-12",
      ].join(" ")}
    >
      <div className={["flex items-center gap-3", alignRight ? "flex-row-reverse md:flex-row-reverse" : ""].join(" ")}>
        <span
          aria-hidden
          className={[
            "h-px transition-[width,background-color] duration-500 ease-out",
            active ? "w-14 bg-accent" : alignRight ? "w-10 bg-accent" : "w-10 bg-ink md:w-6 md:bg-hairline",
          ].join(" ")}
        />
        <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-ink">{eyebrow}</p>
      </div>

      <p className="max-w-[28rem] text-[17px] leading-relaxed text-ink/80">{lede}</p>

      <ul
        className={[
          "space-y-1.5 text-[20px] font-medium tracking-tight text-ink md:text-[22px]",
          alignRight ? "text-right md:text-right" : "",
        ].join(" ")}
      >
        {lines.map((l, i) => (
          <motion.li
            key={l}
            initial={false}
            animate={mounted ? { opacity: 1, x: 0 } : { opacity: 0, x: alignRight ? 12 : -12 }}
            transition={{ duration: 0.55, delay: delay + 0.08 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={[
              "flex items-baseline gap-3 leading-tight",
              alignRight ? "flex-row-reverse" : "",
            ].join(" ")}
          >
            <span className="font-mono text-[10px] tabular-nums text-accent md:hidden">
              0{i + 1}
            </span>
            <span>{l}</span>
          </motion.li>
        ))}
      </ul>

      <Magnetic>
        {side === "left" ? (
          <Link
            href={cta.href}
            className="group mt-2 inline-flex items-center gap-2 rounded-full border border-ink bg-paper px-6 py-3.5 text-[15px] font-medium text-ink transition-[border-color,background-color,color] duration-200 hover:bg-ink hover:text-paper md:px-5 md:py-2.5 md:text-[14px]"
          >
            <span>{cta.label}</span>
            <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
          </Link>
        ) : (
          <Link
            href={cta.href}
            className="group relative mt-2 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[15px] font-medium text-paper shadow-[0_8px_24px_-8px_rgba(18,152,207,0.55)] transition-[box-shadow,transform] duration-200 hover:shadow-[0_8px_28px_-6px_rgba(18,152,207,0.6)] hover:-translate-y-[1px] md:px-5 md:py-2.5 md:text-[14px] md:shadow-none"
          >
            <span>{cta.label}</span>
            <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
          </Link>
        )}
      </Magnetic>
    </motion.div>
  );
}
