import Link from "next/link";
import Image from "next/image";
import { Container } from "@/app/components/Container";
import { Reveal, RevealStagger } from "@/app/components/Reveal";

const COLS = [
  {
    title: "Services",
    links: [
      { label: "BPO / CX", href: "#services-bpo-cx" },
      { label: "AI & Automation", href: "#services-ai-automation" },
      { label: "Genomic Lab Services", href: "#services-genomic-lab" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "Weeve", href: "#products-weeve" },
      { label: "Resilience360", href: "#products-resilience360" },
      { label: "Twine", href: "#products-twine" },
    ],
  },
  {
    title: "Company & Industries",
    links: [
      { label: "BFSI", href: "#industries-bfsi" },
      { label: "Healthcare & Life Sciences", href: "#industries-healthcare" },
      { label: "Telecom & Technology", href: "#industries-telecom" },
      { label: "Education", href: "#industries-education" },
      { label: "About Bencos 360", href: "#about" },
      { label: "Insights", href: "#insights" },
      { label: "Case Studies", href: "#case-studies" },
      { label: "Certifications", href: "#certifications" },
      { label: "Careers", href: "#careers" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative bg-ink text-paper">
      <Container className="pt-24 pb-12 md:pt-28">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-8">
          {/* Brand block */}
          <Reveal className="md:col-span-4" y={10}>
            <Image
              src="/brand/bencos-logo-white.png"
              alt="Bencos 360"
              width={227}
              height={50}
              className="h-9 w-auto"
            />
            <p
              className="mt-8 max-w-sm font-extrabold leading-[1.05] tracking-[-0.025em]"
              style={{ fontSize: "clamp(1.5rem, 2.2vw, 2rem)" }}
            >
              From Operations<br />
              to <span className="italic font-medium text-accent">Outcomes</span>.<br />
              <span className="text-paper/55">Human <span className="text-accent">+</span> AI.</span>
            </p>
          </Reveal>

          {/* Three link columns — stagger */}
          <div className="grid grid-cols-2 gap-8 md:col-span-5 md:grid-cols-3">
            {COLS.map((col, i) => (
              <Reveal key={col.title} delay={120 + i * 90} y={10}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-paper/55">
                  {col.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="group relative inline-block text-[14px] text-paper/85 transition-colors hover:text-paper"
                      >
                        <span className="relative">
                          {l.label}
                          <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          {/* Connect column — visible email + WhatsApp */}
          <Reveal className="md:col-span-3" delay={400} y={10}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-paper/55">Connect</p>
            <ul className="mt-4 space-y-3 text-[14px]">
              <li>
                <Link
                  href="mailto:info@bencos360.com"
                  className="block text-[15px] font-medium text-paper underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
                >
                  info@bencos360.com
                </Link>
                <span className="mt-0.5 block text-[12px] text-paper/50">For all enquiries</span>
              </li>
              <li>
                <Link
                  href="#whatsapp"
                  className="group inline-flex items-center gap-2 text-[14px] text-paper/85 transition-colors hover:text-paper"
                >
                  <span aria-hidden className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                  </span>
                  WhatsApp us
                </Link>
              </li>
              <li className="pt-2 text-[13px] text-paper/55">
                Kolkata · Chennai<br />
                Founded 2022
              </li>
            </ul>
            <Link
              href="#conversion"
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-paper px-5 py-2.5 text-[13px] font-medium text-ink transition-[transform,background-color,color] duration-200 hover:bg-accent hover:text-paper active:translate-y-[1px]"
            >
              <span>Book a demo</span>
              <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
            </Link>
          </Reveal>
        </div>

        {/* Bottom strip */}
        <div className="mt-16 flex flex-col gap-3 border-t border-paper/15 pt-6 text-[12px] text-paper/55 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Bencos 360 Pvt. Ltd. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="#privacy" className="hover:text-paper">Privacy Policy</Link></li>
            <li><Link href="#terms" className="hover:text-paper">Terms</Link></li>
            <li><Link href="#certifications" className="hover:text-paper">Certifications</Link></li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
