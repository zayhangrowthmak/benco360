import Link from "next/link";
import { Container } from "@/app/components/Container";
import { Reveal } from "@/app/components/Reveal";

const SERVICES = [
  {
    name: "BPO / CX",
    lede: "Scale customer support without linear headcount. Human-first, AI handles the simple 70%, escalation is fast.",
    href: "#services-bpo-cx",
    role: "For CX & Operations leaders",
  },
  {
    name: "AI & Automation",
    lede: "GenAI, cloud, digital engineering and enterprise modernization — delivered as production work, not pilots.",
    href: "#services-ai-automation",
    role: "For CTOs and Heads of Transformation",
  },
  {
    name: "Genomic Lab Services",
    lede: "Sample-to-report genomic processing as a managed service — distinct from the Twine platform license.",
    href: "#services-genomic-lab",
    role: "For Lab Directors and CROs",
  },
];

export function ServicesPillar() {
  return (
    <section id="services" aria-labelledby="services-heading" className="relative bg-cream py-20 md:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-5 md:sticky md:top-32 md:self-start">
            <div className="flex items-center gap-3">
              <span aria-hidden className="h-px w-12 bg-ink" />
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-ink">
                The Services eye
              </p>
            </div>
            <h2
              id="services-heading"
              className="mt-6 font-extrabold leading-[0.95] tracking-[-0.03em] text-ink"
              style={{ fontSize: "var(--text-huge)" }}
            >
              Outsourced operations,<br />
              <span className="text-mute">run by our own</span><br />
              200+ team.
            </h2>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-ink/80">
              Built in Kolkata and Chennai. Three lines, one delivery standard — humans where empathy
              matters, automation where it doesn&apos;t.
            </p>
            <Link
              href="#conversion"
              className="group mt-8 inline-flex items-center gap-2 rounded-full border border-ink bg-transparent px-5 py-2.5 text-[14px] font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              <span>Get a services consultation</span>
              <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">
                →
              </span>
            </Link>
          </Reveal>

          <ol className="md:col-span-7">
            {SERVICES.map((s, i) => (
              <Reveal key={s.name} delay={120 + i * 110} y={18}>
                <li className="border-t border-ink/15 first:border-t-0">
                  <Link href={s.href} className="group block py-10 md:py-10 transition-colors">
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-4 md:gap-6">
                        <span className="font-mono text-[12px] tabular-nums text-mute">
                          0{i + 1}
                        </span>
                        <span
                          className="font-extrabold tracking-[-0.025em] text-ink transition-colors duration-300 group-hover:text-ink"
                          style={{ fontSize: "var(--text-display)" }}
                        >
                          {s.name}
                        </span>
                      </div>
                      <span
                        aria-hidden
                        className="text-[18px] text-ink/60 transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-ink"
                      >
                        →
                      </span>
                    </div>
                    <div className="mt-4 grid grid-cols-1 gap-3 md:ml-12 md:grid-cols-[1fr_auto] md:gap-8">
                      <p className="max-w-xl text-[16px] leading-relaxed text-ink/75">{s.lede}</p>
                      <p className="text-[12px] uppercase tracking-[0.15em] text-mute md:text-right">
                        {s.role}
                      </p>
                    </div>
                  </Link>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
