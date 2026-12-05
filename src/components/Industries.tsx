import { INDUSTRIES } from "@/lib/data";

export default function Industries() {
  const items = [...INDUSTRIES, ...INDUSTRIES];
  return (
    <section aria-label="Industries we serve" className="border-y border-ink-100 bg-ink-50/60 py-8">
      <div className="container-site flex flex-col items-center gap-6 md:flex-row md:gap-10">
        <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">
          Trusted across industries
        </p>
        <div className="mask-fade-x relative w-full overflow-hidden">
          <ul className="flex w-max animate-marquee gap-12 hover:[animation-play-state:paused]">
            {items.map((name, i) => (
              <li
                key={i}
                aria-hidden={i >= INDUSTRIES.length}
                className="whitespace-nowrap font-display text-lg font-semibold text-ink-400"
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
