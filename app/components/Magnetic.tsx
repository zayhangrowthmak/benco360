"use client";

import { useRef, useEffect, ReactNode } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

type Props = {
  children: ReactNode;
  strength?: number;
  radius?: number;
  className?: string;
};

/** Magnetic pull — the element drifts toward the cursor when within `radius` px. Used on hero CTAs. */
export function Magnetic({ children, strength = 0.28, radius = 120, className }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 18, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 180, damping: 18, mass: 0.3 });

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const d = Math.hypot(dx, dy);
      if (d < radius) {
        x.set(dx * strength);
        y.set(dy * strength);
      } else {
        x.set(0);
        y.set(0);
      }
    };
    const onLeave = () => {
      x.set(0);
      y.set(0);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, [radius, strength, x, y, reduced]);

  return (
    <motion.div ref={ref} style={{ x: reduced ? 0 : sx, y: reduced ? 0 : sy }} className={className}>
      {children}
    </motion.div>
  );
}
