"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Container } from "@/app/components/Container";
import { BookDemoButton } from "@/app/components/BookDemoButton";
import { cn } from "@/app/lib/cn";

const NAV = [
  { label: "Services", href: "#services" },
  { label: "Products", href: "#products" },
  { label: "Industries", href: "#industries" },
  { label: "Insights", href: "#insights" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#conversion" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the panel is open; close on Esc.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled || open
            ? "bg-paper/90 backdrop-blur border-b border-hairline"
            : "bg-transparent border-b border-transparent",
        )}
      >
        <Container className={cn("flex items-center justify-between transition-[height] duration-500", scrolled ? "h-14 md:h-16" : "h-16 md:h-20")}>
          <Link href="/" aria-label="Bencos 360 — Home" className="group flex items-center" onClick={() => setOpen(false)}>
            <Image
              src="/brand/bencos-logo-black.png"
              alt="Bencos 360"
              width={222}
              height={49}
              priority
              className="h-7 w-auto transition-transform duration-300 ease-out group-hover:scale-[1.02] md:h-8"
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-7 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative text-[14px] font-medium text-ink/80 transition-colors hover:text-ink"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            <Link
              href="mailto:info@bencos360.com"
              className="hidden text-[13px] text-mute hover:text-ink transition-colors md:inline"
            >
              info@bencos360.com
            </Link>
            {/* On mobile we route demo via the hamburger menu instead — keeps the header uncluttered. */}
            <div className="hidden sm:flex">
              <BookDemoButton className="whitespace-nowrap" />
            </div>

            {/* Hamburger — visible below lg */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="relative ml-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-hairline bg-paper text-ink transition-colors duration-200 hover:border-ink lg:hidden"
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <span className="relative block h-3.5 w-5" aria-hidden>
                <motion.span
                  className="absolute left-0 top-0 block h-[2px] w-full rounded-full bg-ink"
                  initial={false}
                  animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.span
                  className="absolute left-0 top-1/2 block h-[2px] w-full -translate-y-1/2 rounded-full bg-ink"
                  initial={false}
                  animate={open ? { opacity: 0 } : { opacity: 1 }}
                  transition={{ duration: 0.15 }}
                />
                <motion.span
                  className="absolute bottom-0 left-0 block h-[2px] w-full rounded-full bg-ink"
                  initial={false}
                  animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                />
              </span>
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile menu panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-panel"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-16 z-40 flex flex-col bg-paper lg:hidden"
            style={{ height: "calc(100dvh - 4rem)" }}
            role="dialog"
            aria-modal="true"
            aria-label="Main menu"
          >
            <Container className="flex h-full flex-col justify-between py-10">
              {/* Nav — two-column split: Services items left, Products items right (the two-eyes principle in the menu too) */}
              <nav>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mute">
                  Two eyes, one company
                </p>
                <ul className="mt-6 space-y-1">
                  {NAV.map((item, i) => (
                    <motion.li
                      key={item.href}
                      initial={reduce ? false : { opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.08 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="group flex items-baseline justify-between border-b border-hairline py-4"
                      >
                        <span className="font-extrabold tracking-[-0.025em] text-ink" style={{ fontSize: "clamp(2rem, 9vw, 3rem)" }}>
                          {item.label}
                        </span>
                        <span
                          aria-hidden
                          className="text-[18px] text-mute transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-accent"
                        >
                          →
                        </span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              {/* Direct contact + primary CTA at the bottom of the panel */}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="mt-10 space-y-5"
              >
                <Link
                  href="mailto:info@bencos360.com"
                  onClick={() => setOpen(false)}
                  className="block text-[20px] font-medium text-ink underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
                >
                  info@bencos360.com
                </Link>
                <div className="flex items-center gap-3 text-[14px] text-mute">
                  <span aria-hidden className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                  </span>
                  <span>WhatsApp · Kolkata + Chennai</span>
                </div>

                <Link
                  href="#conversion"
                  onClick={() => setOpen(false)}
                  className="group mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-[15px] font-medium text-paper transition-[background-color,transform] duration-200 hover:bg-accent active:translate-y-[1px]"
                >
                  <span>Book a demo</span>
                  <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
                </Link>
              </motion.div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
