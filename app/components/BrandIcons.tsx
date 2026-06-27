/** Bespoke line-art icons — built by hand, not from a library. Each is 32×32 viewBox,
 *  uses currentColor so it inherits the surrounding text color, and is drawn with simple
 *  geometry that ties back to the brand (circles, rules, the cyan accent).
 *
 *  Stroke is 1.5 by default — gives the icons a precise, considered weight that matches
 *  the rest of the site's typography. */

type IconProps = {
  className?: string;
  strokeWidth?: number;
};

const base = "shrink-0";

/* ─── Value-pillar icons (4) ───────────────────────────────────────────────── */

/** Human + AI — two overlapping circles, the brand's two-eyes motif distilled. */
export function IconTwoEyes({ className = "", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${base} ${className}`}
      aria-hidden
    >
      <circle cx="11" cy="16" r="7.5" />
      <circle cx="21" cy="16" r="7.5" />
      <circle cx="11" cy="16" r="1.4" fill="currentColor" />
      <circle cx="21" cy="16" r="1.4" fill="currentColor" />
    </svg>
  );
}

/** From Operations to Outcomes — left dot, transformation, right dot. */
export function IconTransform({ className = "", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${base} ${className}`}
      aria-hidden
    >
      <circle cx="6" cy="16" r="3.5" />
      <path d="M11 16H23" />
      <path d="M19 11.5L23.5 16L19 20.5" />
      <circle cx="27" cy="16" r="1.6" fill="currentColor" />
    </svg>
  );
}

/** Own team — cluster of dots connected, signalling people on one payroll. */
export function IconCluster({ className = "", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${base} ${className}`}
      aria-hidden
    >
      <path d="M10 10L22 10L16 24Z" />
      <circle cx="10" cy="10" r="2.5" fill="currentColor" stroke="none" />
      <circle cx="22" cy="10" r="2.5" fill="currentColor" stroke="none" />
      <circle cx="16" cy="24" r="2.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Real proof — a precise check inside a slightly-imperfect circle. */
export function IconProof({ className = "", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${base} ${className}`}
      aria-hidden
    >
      <circle cx="16" cy="16" r="11" />
      <path d="M10.5 16.5L14.5 20.5L22 13" />
    </svg>
  );
}

/** Growth Acceleration — rising chart line with arrow. */
export function IconChart({ className = "", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${base} ${className}`}
      aria-hidden
    >
      <path d="M5 26V12" />
      <path d="M11 26V18" />
      <path d="M17 26V15" />
      <path d="M23 26V9" />
      <path d="M5 28H27" />
      <path d="M9 9L23 4" />
      <path d="M20 4L23 4L23 7" />
    </svg>
  );
}

/** Agile Operations — continuous loop with arrows, signalling iteration. */
export function IconCycle({ className = "", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${base} ${className}`}
      aria-hidden
    >
      <path d="M26 14C24.5 9.5 20.5 6.5 16 6.5C12 6.5 8.5 8.8 6.7 12" />
      <path d="M6 18C7.5 22.5 11.5 25.5 16 25.5C20 25.5 23.5 23.2 25.3 20" />
      <path d="M22 14L26 14L26 10" />
      <path d="M10 18L6 18L6 22" />
    </svg>
  );
}

/** Digital Resilience — shield with check, signalling protection plus verification. */
export function IconShield({ className = "", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${base} ${className}`}
      aria-hidden
    >
      <path d="M16 4L26 8V16C26 22 21.5 26.5 16 28.5C10.5 26.5 6 22 6 16V8L16 4Z" />
      <path d="M11 16L14.5 19.5L21 13" />
    </svg>
  );
}

/* ─── Industry icons (4) ───────────────────────────────────────────────────── */

/** BFSI — bank pillars. */
export function IconBank({ className = "", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${base} ${className}`}
      aria-hidden
    >
      <path d="M4 13L16 6L28 13" />
      <path d="M7 14V25" />
      <path d="M13 14V25" />
      <path d="M19 14V25" />
      <path d="M25 14V25" />
      <path d="M3 27H29" />
    </svg>
  );
}

/** Healthcare & Life Sciences — DNA helix simplified. */
export function IconDna({ className = "", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${base} ${className}`}
      aria-hidden
    >
      <path d="M11 5C11 11 21 13 21 19C21 25 11 27 11 27" />
      <path d="M21 5C21 11 11 13 11 19C11 25 21 27 21 27" />
      <path d="M11.5 9H20.5" />
      <path d="M11.5 16H20.5" />
      <path d="M11.5 23H20.5" />
    </svg>
  );
}

/** Telecom — signal arcs. */
export function IconSignal({ className = "", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${base} ${className}`}
      aria-hidden
    >
      <circle cx="16" cy="22" r="2" fill="currentColor" stroke="none" />
      <path d="M21 18.5C22.5 17 22.5 14 21 12.5" />
      <path d="M11 18.5C9.5 17 9.5 14 11 12.5" />
      <path d="M25 22C29 18 29 11 25 7" />
      <path d="M7 22C3 18 3 11 7 7" />
    </svg>
  );
}

/** Education — mortarboard. */
export function IconCap({ className = "", strokeWidth = 1.5 }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${base} ${className}`}
      aria-hidden
    >
      <path d="M4 12.5L16 7L28 12.5L16 18Z" />
      <path d="M10 15.5V22C10 22 12.5 25 16 25C19.5 25 22 22 22 22V15.5" />
      <path d="M28 12.5V22" />
      <circle cx="28" cy="24" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
