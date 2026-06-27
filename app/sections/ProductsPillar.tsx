import Link from "next/link";
import { Container } from "@/app/components/Container";
import { Reveal } from "@/app/components/Reveal";

const PRODUCTS = [
  {
    name: "Weeve",
    tagline: "Loan recovery that keeps members.",
    lede: "White-label collections SaaS for credit unions in Canada, Ireland and the EU. Discreet text-led recovery — not aggressive calls.",
    href: "#products-weeve",
    role: "For Heads of Collections",
  },
  {
    name: "Resilience360",
    tagline: "Climate & physical risk, decision-ready.",
    lede: "Hyperlocal scoring, resilience index, and TCFD/TNFD disclosure in ~14 hours instead of a month-long Big-Four engagement.",
    href: "#products-resilience360",
    role: "For Risk, ESG & Infrastructure",
  },
  {
    name: "Twine",
    tagline: "CE-IVD certified NGS, ~5× faster.",
    lede: "Genomic data into actionable reports. Two modes — clinical (certified) and research (no-code). Run a blind-sample accuracy test on your own data.",
    href: "#products-twine",
    role: "For Lab Directors & Researchers",
  },
];

export function ProductsPillar() {
  return (
    <section id="products" aria-labelledby="products-heading" className="relative bg-paper py-20 md:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          {/* Mirror of Services — sticky panel on the right, content on the left. */}
          <ol className="md:col-span-7 md:order-1">
            {PRODUCTS.map((p, i) => (
              <Reveal key={p.name} delay={120 + i * 110} y={18}>
                <li className="border-t border-ink/15 first:border-t-0">
                  <Link href={p.href} className="group block py-10 md:py-10 transition-colors">
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-4 md:gap-6">
                        <span className="font-mono text-[12px] tabular-nums text-mute">
                          0{i + 1}
                        </span>
                        <span
                          className="font-extrabold tracking-[-0.025em] text-ink"
                          style={{ fontSize: "var(--text-display)" }}
                        >
                          {p.name}
                        </span>
                      </div>
                      <span
                        aria-hidden
                        className="text-[18px] text-ink/60 transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-accent"
                      >
                        →
                      </span>
                    </div>
                    <div className="mt-4 grid grid-cols-1 gap-3 md:ml-12 md:grid-cols-[1fr_auto] md:gap-8">
                      <div className="max-w-xl">
                        <p className="text-[15px] font-medium text-accent">{p.tagline}</p>
                        <p className="mt-2 text-[16px] leading-relaxed text-ink/75">{p.lede}</p>
                      </div>
                      <p className="text-[12px] uppercase tracking-[0.15em] text-mute md:text-right">
                        {p.role}
                      </p>
                    </div>
                  </Link>
                </li>
              </Reveal>
            ))}
          </ol>

          <Reveal className="md:col-span-5 md:order-2 md:sticky md:top-32 md:self-start md:text-right">
            <div className="flex items-center gap-3 md:flex-row-reverse">
              <span aria-hidden className="h-px w-12 bg-accent" />
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-ink">
                The Products eye
              </p>
            </div>
            <h2
              id="products-heading"
              className="mt-6 font-extrabold leading-[0.95] tracking-[-0.03em] text-ink"
              style={{ fontSize: "var(--text-huge)" }}
            >
              SaaS that ships<br />
              <span className="text-mute">to enterprises across</span><br />
              three continents.
            </h2>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-ink/80 md:ml-auto">
              Three products, three buyers, three sales motions — all built in-house. Each one shipped
              to real clients you can name.
            </p>
            <Link
              href="#conversion"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[14px] font-medium text-paper transition-[box-shadow,transform] duration-200 hover:shadow-[0_8px_28px_-6px_rgba(18,152,207,0.6)] hover:-translate-y-[1px]"
            >
              <span>Book a product demo</span>
              <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">
                →
              </span>
            </Link>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
