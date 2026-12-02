"use client";

import AnimateOnScroll from "./AnimateOnScroll";
import SectionHeading from "./SectionHeading";
import { SERVICES } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="section-padding section-alt">
      <div className="container-tight">
        <SectionHeading
          label="Services"
          title="What Batman Tech Lab offers"
          description="All types of IT services and software solutions — from websites and e-commerce to SaaS products and digital tools. Everything a business needs to succeed online."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <AnimateOnScroll key={service.title} delay={i * 0.08}>
                <div className="group h-full card rounded-2xl p-6 sm:p-8 hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center mb-5 group-hover:bg-indigo-100 transition-colors">
                    <Icon size={22} className="text-indigo-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </AnimateOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
