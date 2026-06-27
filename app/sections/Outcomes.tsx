import { Container } from "@/app/components/Container";
import { CountUp } from "@/app/components/CountUp";
import { Reveal } from "@/app/components/Reveal";

const METRICS = [
  { value: 200, suffix: "+", label: "people on delivery", sub: "Kolkata + Chennai" },
  { value: 2022, suffix: "", label: "founded", sub: "scaled from 6 to 200+" },
  { value: 4, suffix: "", label: "industries served", sub: "BFSI · Healthcare · Telecom · Education" },
  { value: 6, suffix: "", label: "lines under one brand", sub: "3 services · 3 products" },
];

export function Outcomes() {
  return (
    <section
      aria-label="What the numbers actually look like"
      className="relative bg-ink py-20 text-paper md:py-32"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
            <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-paper/60">
              What the numbers actually look like
            </p>
            <p className="max-w-md text-[15px] leading-relaxed text-paper/70">
              Real figures from the company brief. Where a number isn&apos;t in the brief, it isn&apos;t on this page.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden border-y border-paper/15 bg-paper/15 sm:grid-cols-2 md:mt-20 md:grid-cols-4">
          {METRICS.map((m, i) => (
            <Reveal key={m.label} delay={i * 110} className="block">
              <div className="group relative h-full bg-ink p-10 transition-colors duration-300 hover:bg-[#0a0a0a] md:p-10">
                <div
                  className="font-extrabold leading-none tracking-[-0.04em] text-paper tabular-nums"
                  style={{ fontSize: "clamp(4rem, 8vw, 6.5rem)" }}
                >
                  <CountUp to={m.value} suffix={m.suffix} duration={1500} />
                </div>
                <div className="mt-6 text-[14px] font-medium text-paper">{m.label}</div>
                <div className="mt-1 text-[12px] text-paper/55">{m.sub}</div>
                <span
                  aria-hidden
                  className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-[width] duration-500 ease-out group-hover:w-full"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
