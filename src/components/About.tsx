"use client";

import { MapPin } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";
import SectionHeading from "./SectionHeading";
import Counter from "./Counter";
import { STATS } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container-tight">
        <SectionHeading
          label="About"
          title="What Batman Tech Lab does"
        />

        <div className="grid md:grid-cols-5 gap-12 md:gap-16 items-start">
          <div className="md:col-span-3 space-y-6">
            <AnimateOnScroll>
              <p className="text-lg text-slate-600 leading-relaxed">
                Batman Tech Lab is an IT service provider specializing in{" "}
                <span className="text-slate-900 font-medium">
                  customized software solutions and product development
                </span>
                . From simple business websites to complex e-commerce platforms
                and SaaS applications — Batman Tech Lab handles all types of
                software and IT service needs.
              </p>
            </AnimateOnScroll>

            <AnimateOnScroll delay={0.1}>
              <p className="text-lg text-slate-600 leading-relaxed">
                The services cover{" "}
                <span className="text-slate-900 font-medium">
                  web development, mobile-friendly applications, e-commerce
                  solutions, digital products,
                </span>{" "}
                and{" "}
                <span className="text-slate-900 font-medium">
                  SEO & performance optimization
                </span>
                . Built on modern technologies like React, Next.js, TypeScript,
                and Node.js — every project is delivered with clean code and
                professional quality.
              </p>
            </AnimateOnScroll>

            <AnimateOnScroll delay={0.2}>
              <p className="text-lg text-slate-600 leading-relaxed">
                Whether it&apos;s a B2B procurement platform, a personalized
                recommendation engine, an educational portal, or premium UI
                templates — Batman Tech Lab turns complex business requirements
                into simple, high-performing software that gets results.
              </p>
            </AnimateOnScroll>

            <AnimateOnScroll delay={0.3}>
              <div className="flex items-center gap-2 text-slate-500 pt-2">
                <MapPin size={16} className="text-indigo-600" />
                <span>Karur, Tamil Nadu, India</span>
              </div>
            </AnimateOnScroll>
          </div>

          <div className="md:col-span-2 space-y-6">
            {STATS.map((stat, i) => (
              <AnimateOnScroll key={stat.label} delay={i * 0.15} direction="right">
                <div className="card rounded-xl p-6">
                  <div className="text-4xl font-bold gradient-text mb-1">
                    <Counter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm text-slate-500 font-medium">
                    {stat.label}
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
