"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function Conversion() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setVisible(true);
            io.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="conversion" aria-labelledby="conversion-heading" className="relative bg-paper">
      <h2 id="conversion-heading" className="sr-only">Two ways in — services consultation or product demo</h2>

      <div ref={ref} className="grid grid-cols-1 md:grid-cols-2">
        {/* Services side — slides in from the left so the two panes "meet at the seam." */}
        <motion.div
          initial={reduce ? false : { x: -24, opacity: 0 }}
          animate={visible ? { x: 0, opacity: 1 } : { x: -24, opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <ConversionPane
            tone="light"
            eyebrow="Services"
            headline={<>Talk to the team who would <em className="not-italic font-medium text-mute">actually run it</em>.</>}
            lede="Tell us your support volume, channels and region. We&apos;ll come back with a real cost-to-serve assessment within two working days — no generic intake form, no slide deck."
            cta={{ label: "Get a services consultation", href: "mailto:info@bencos360.com?subject=Services consultation" }}
            contact={[
              { kind: "email", value: "info@bencos360.com" },
              { kind: "whatsapp", value: "WhatsApp the Services team" },
            ]}
          />
        </motion.div>
        <motion.div
          initial={reduce ? false : { x: 24, opacity: 0 }}
          animate={visible ? { x: 0, opacity: 1 } : { x: 24, opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <ConversionPane
            tone="dark"
            eyebrow="Products"
            headline={<>Or watch the product <em className="not-italic font-medium text-paper/60">do the thing</em>.</>}
            lede="Pick Weeve, Resilience360 or Twine. We&apos;ll set up a tailored 30-minute walkthrough with the person who built it — and for Twine, we&apos;ll re-analyse a blind sample on the call."
            cta={{ label: "Book a product demo", href: "mailto:info@bencos360.com?subject=Product demo" }}
            contact={[
              { kind: "email", value: "info@bencos360.com" },
              { kind: "whatsapp", value: "WhatsApp the Products team" },
            ]}
          />
        </motion.div>
      </div>
    </section>
  );
}

function ConversionPane({
  tone,
  eyebrow,
  headline,
  lede,
  cta,
  contact,
}: {
  tone: "light" | "dark";
  eyebrow: string;
  headline: React.ReactNode;
  lede: string;
  cta: { label: string; href: string };
  contact: { kind: "email" | "whatsapp"; value: string }[];
}) {
  const isDark = tone === "dark";
  return (
    <div
      className={[
        "relative flex h-full flex-col gap-8 px-6 py-24 md:px-12 md:py-28 lg:px-16",
        isDark ? "bg-ink text-paper" : "bg-cream text-ink",
      ].join(" ")}
    >
      <div className="flex items-center gap-3">
        <span aria-hidden className={["h-px w-12", isDark ? "bg-accent" : "bg-ink"].join(" ")} />
        <p
          className={[
            "text-[12px] font-semibold uppercase tracking-[0.18em]",
            isDark ? "text-paper" : "text-ink",
          ].join(" ")}
        >
          {eyebrow}
        </p>
      </div>

      <h3
        className="max-w-xl font-extrabold leading-[1.02] tracking-[-0.025em]"
        style={{ fontSize: "var(--text-display)" }}
      >
        {headline}
      </h3>

      <p className={["max-w-md text-[16px] leading-relaxed", isDark ? "text-paper/75" : "text-ink/75"].join(" ")}>
        {lede}
      </p>

      <Link
        href={cta.href}
        className={[
          "group inline-flex w-fit items-center gap-2 rounded-full px-7 py-4 text-[15px] font-medium transition-[box-shadow,transform,background-color,color] duration-300 md:px-6 md:py-3 md:text-[14px]",
          isDark
            ? "bg-paper text-ink hover:bg-accent hover:text-paper hover:shadow-[0_8px_28px_-6px_rgba(18,152,207,0.55)] hover:-translate-y-[1px]"
            : "bg-ink text-paper hover:bg-accent",
        ].join(" ")}
      >
        <span>{cta.label}</span>
        <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
      </Link>

      <ul className={["mt-2 flex flex-wrap gap-x-6 gap-y-2 text-[13px]", isDark ? "text-paper/60" : "text-mute"].join(" ")}>
        {contact.map((c) => (
          <li key={c.value}>
            {c.kind === "email" ? (
              <Link
                href={`mailto:${c.value}`}
                className={["underline-offset-4 hover:underline", isDark ? "hover:text-paper" : "hover:text-ink"].join(" ")}
              >
                {c.value}
              </Link>
            ) : (
              <span>{c.value}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
