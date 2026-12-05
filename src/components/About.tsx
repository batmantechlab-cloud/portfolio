import { ShieldCheck } from "lucide-react";
import { TECH_STACK, VALUES } from "@/lib/data";
import { Reveal, Stagger, StaggerItem } from "./motion";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-site grid gap-16 lg:grid-cols-2 lg:gap-24">
        <div>
          <Reveal>
            <p className="eyebrow">About us</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-[2.6rem] text-balance">
              A dependable technology partner for growing businesses
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink-600">
              <p>
                Batman Tech Lab is a software development company based in
                Tamil Nadu, working with clients across India and abroad. We
                build custom websites, e-commerce platforms and SaaS products
                that turn complex requirements into simple, reliable software.
              </p>
              <p>
                Our clients include a century-old B2B supplier in the United States, a
                precision manufacturing company, a leading tuition centre and
                fast-growing startups.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">
                Technologies we use
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {TECH_STACK.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-ink-100 bg-white px-3.5 py-1.5 text-sm font-medium text-ink-700"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <div>
          <Stagger className="grid gap-4 sm:grid-cols-2">
            {VALUES.map((v) => (
              <StaggerItem
                key={v.title}
                className="rounded-3xl border border-ink-100 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.3)]"
              >
                <ShieldCheck size={22} className="text-brand-600" strokeWidth={1.75} />
                <h3 className="mt-5 text-base font-semibold">{v.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-600">
                  {v.description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
