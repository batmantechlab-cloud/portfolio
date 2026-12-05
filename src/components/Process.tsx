import { PROCESS } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import { Stagger, StaggerItem } from "./motion";

export default function Process() {
  return (
    <section id="process" className="section relative overflow-hidden bg-ink-950">
      <div aria-hidden className="grid-bg-dark mask-fade-b absolute inset-0" />
      <div className="container-site relative">
        <SectionHeading
          dark
          eyebrow="How we work"
          title="A simple, transparent process"
          description="You always know what is being built, when it will be ready, and what it costs."
        />

        <Stagger as="ol" className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((item) => (
            <StaggerItem
              as="li"
              key={item.step}
              className="group relative rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition-colors duration-500 hover:border-white/20 hover:bg-white/[0.06]"
            >
              <span className="font-display text-sm font-semibold text-brand-400">
                {item.step}
              </span>
              <span
                aria-hidden
                className="mt-4 block h-px w-full origin-left scale-x-[0.25] bg-gradient-to-r from-brand-400 to-transparent transition-transform duration-700 group-hover:scale-x-100"
              />
              <h3 className="mt-6 text-xl font-semibold !text-white">{item.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-300">
                {item.description}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
