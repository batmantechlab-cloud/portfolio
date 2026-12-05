import { Check } from "lucide-react";
import { SERVICES } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import { Stagger, StaggerItem } from "./motion";

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container-site">
        <SectionHeading
          eyebrow="Services"
          title="Everything you need to build and grow online"
          description="From your first website to a full SaaS platform, one team handles design, development, launch and SEO."
        />

        <Stagger className="grid gap-px overflow-hidden rounded-3xl border border-ink-100 bg-ink-100 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <StaggerItem
                as="article"
                key={service.title}
                className="group relative bg-white p-8 transition-colors duration-500 hover:bg-ink-50/70"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-ink-100 bg-white text-brand-600 shadow-sm transition-all duration-500 group-hover:-translate-y-1 group-hover:border-brand-200 group-hover:shadow-md">
                  <Icon size={22} strokeWidth={1.75} />
                </span>
                <h3 className="mt-6 text-lg font-semibold">{service.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-600">
                  {service.description}
                </p>
                <ul className="mt-6 space-y-2">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-center gap-2 text-sm text-ink-700">
                      <Check size={14} className="text-brand-600" strokeWidth={2.5} />
                      {point}
                    </li>
                  ))}
                </ul>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
