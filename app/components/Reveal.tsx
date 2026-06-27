"use client";

import { ReactNode, useEffect, useRef, useState, Children, cloneElement, isValidElement } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
  y?: number;
  threshold?: number;
};

export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
  y = 14,
  threshold = 0.12,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;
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
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, visible]);

  const style: React.CSSProperties = reduced
    ? {}
    : {
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : `translateY(${y}px)`,
        transition: `opacity 700ms var(--ease-out-soft) ${delay}ms, transform 700ms var(--ease-out-soft) ${delay}ms`,
        willChange: "opacity, transform",
      };

  const Component = Tag as React.ElementType;
  return (
    <Component ref={ref as never} className={className} style={style}>
      {children}
    </Component>
  );
}

type RevealStaggerProps = {
  children: ReactNode;
  className?: string;
  step?: number;
  start?: number;
  y?: number;
};

/** Reveals each direct child with a stagger. Useful for lists and grids. */
export function RevealStagger({ children, className = "", step = 70, start = 0, y = 14 }: RevealStaggerProps) {
  const arr = Children.toArray(children);
  return (
    <div className={className}>
      {arr.map((child, i) => {
        const delay = start + i * step;
        if (isValidElement(child)) {
          return (
            <Reveal key={(child.key ?? i).toString()} delay={delay} y={y}>
              {child}
            </Reveal>
          );
        }
        return (
          <Reveal key={i} delay={delay} y={y}>
            {child}
          </Reveal>
        );
      })}
    </div>
  );
}
