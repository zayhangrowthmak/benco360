import { Container } from "@/app/components/Container";
import { Reveal } from "@/app/components/Reveal";

const CLIENTS = [
  { name: "JSW", style: "font-extrabold tracking-[-0.04em]" },
  { name: "Club Mahindra", style: "font-semibold tracking-tight italic" },
  { name: "NDMA", style: "font-bold tracking-[0.04em]" },
  { name: "ICMR", style: "font-bold tracking-[0.05em]" },
  { name: "NTT DATA", style: "font-extrabold tracking-tight" },
  { name: "Govt. of India", style: "font-medium tracking-tight" },
  { name: "Global Climate Programs", style: "font-semibold italic tracking-tight" },
];

export function ProofBand() {
  // Duplicate the list so the marquee loops seamlessly.
  const doubled = [...CLIENTS, ...CLIENTS];

  return (
    <section
      aria-label="Real institutions that work with Bencos 360"
      className="relative border-y border-hairline bg-paper py-12 md:py-16"
    >
      <Container className="mb-8">
        <Reveal>
          <div className="flex flex-col items-start gap-3 md:flex-row md:items-baseline md:justify-between md:gap-12">
            <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-mute">
              Real work, named institutions
            </p>
            <p className="max-w-md text-[12px] leading-relaxed text-mute">
              Indian Government programs, healthcare research bodies, infrastructure groups, and
              global technology partners — no badges, no logos we haven&apos;t earned.
            </p>
          </div>
        </Reveal>
      </Container>

      {/* Marquee — continuous horizontal scroll, pause on hover. The motion communicates
          "always-on delivery." */}
      <div className="marquee-pause group relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <ul className="marquee-track flex w-max items-center gap-12 will-change-transform md:gap-20">
          {doubled.map((c, i) => (
            <li
              key={`${c.name}-${i}`}
              className={[
                "shrink-0 select-none text-[28px] leading-none text-ink/80 transition-colors duration-300 hover:text-ink md:text-[34px]",
                c.style,
              ].join(" ")}
              aria-hidden={i >= CLIENTS.length}
            >
              {c.name}
              <span className="ml-12 inline-block text-mute md:ml-20" aria-hidden>
                ·
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
