"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Container } from "@/app/components/Container";
import { Reveal } from "@/app/components/Reveal";

const INDUSTRIES = [
  {
    name: "BFSI",
    full: "Banking, Financial Services & Insurance",
    services: ["BPO / CX (banking back-office)", "Collections & compliance"],
    products: ["Weeve (loan-collections SaaS)"],
    href: "#industries-bfsi",
  },
  {
    name: "Healthcare & Life Sciences",
    full: "Health systems, research bodies, diagnostics",
    services: ["Genomic Lab Services (sample-to-report)"],
    products: ["Twine (NGS platform — clinical & research)"],
    href: "#industries-healthcare",
  },
  {
    name: "Telecom & Technology",
    full: "Carriers and tech enterprises",
    services: ["BPO / CX (omnichannel support)", "AI & Automation"],
    products: ["Resilience360 (infrastructure risk)"],
    href: "#industries-telecom",
  },
  {
    name: "Education & E-Learning",
    full: "Universities, edtech, public-sector education",
    services: ["BPO / CX (learner support)"],
    products: ["Resilience360 (disaster-mgmt education)"],
    href: "#industries-education",
  },
];

export function Industries() {
  const [open, setOpen] = useState<number | null>(null);
  const reduce = useReducedMotion();

  return (
    <section id="industries" aria-labelledby="industries-heading" className="relative bg-paper py-20 md:py-32">
      <Container>
        <Reveal>
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span aria-hidden className="h-px w-12 bg-ink" />
                <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-ink">
                  Or come in by your industry
                </p>
              </div>
              <h2
                id="industries-heading"
                className="mt-6 max-w-3xl font-extrabold leading-[0.95] tracking-[-0.03em]"
                style={{ fontSize: "var(--text-huge)" }}
              >
                Pick your world.<br />
                <span className="text-mute">See what Bencos runs</span><br />
                <span className="text-mute">and what Bencos ships</span> — <span className="text-accent italic font-medium">both</span>.
              </h2>
            </div>
            <p className="max-w-sm text-[15px] leading-relaxed text-ink/70">
              Every industry tile reveals both Services and Products relevant to it. The two-eyes
              principle holds at the vertical level too.
            </p>
          </div>
        </Reveal>

        <ul className="mt-14 divide-y divide-ink/15 border-y border-ink/15 md:mt-20">
          {INDUSTRIES.map((ind, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={ind.name} delay={i * 90} y={12}>
                <li>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-8 text-left transition-colors hover:bg-cream/70 md:py-10"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-baseline gap-5 md:gap-8">
                      <span className="font-mono text-[12px] tabular-nums text-mute transition-colors group-hover:text-accent">
                        0{i + 1}
                      </span>
                      <div>
                        <span
                          className="block font-extrabold tracking-[-0.025em] text-ink transition-transform duration-300 group-hover:translate-x-1"
                          style={{ fontSize: "var(--text-display)" }}
                        >
                          {ind.name}
                        </span>
                        <span className="mt-1 block text-[14px] text-mute">{ind.full}</span>
                      </div>
                    </div>
                    <motion.span
                      aria-hidden
                      initial={false}
                      animate={{ rotate: isOpen ? 45 : 0, scale: isOpen ? 1.05 : 1 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className={[
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-[18px] transition-colors",
                        isOpen ? "border-accent bg-accent text-paper" : "border-ink/30 text-ink group-hover:border-ink",
                      ].join(" ")}
                    >
                      +
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <motion.div
                          initial={reduce ? false : { y: -8 }}
                          animate={{ y: 0 }}
                          exit={reduce ? undefined : { y: -8 }}
                          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                          className="grid grid-cols-1 gap-8 pb-10 pl-0 md:grid-cols-2 md:gap-16 md:pl-20"
                        >
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mute">
                              Services we run
                            </p>
                            <ul className="mt-4 space-y-2 text-[16px] text-ink">
                              {ind.services.map((s) => (
                                <li key={s} className="leading-snug">— {s}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
                              Products we ship
                            </p>
                            <ul className="mt-4 space-y-2 text-[16px] text-ink">
                              {ind.products.map((p) => (
                                <li key={p} className="leading-snug">— {p}</li>
                              ))}
                            </ul>
                            <Link
                              href={ind.href}
                              className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
                            >
                              See the full {ind.name} page →
                            </Link>
                          </div>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
