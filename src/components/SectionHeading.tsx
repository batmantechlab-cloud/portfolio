"use client";

import AnimateOnScroll from "./AnimateOnScroll";

interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
}

export default function SectionHeading({
  label,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="text-center mb-16 md:mb-20">
      <AnimateOnScroll>
        <span className="inline-block text-sm font-semibold tracking-widest uppercase text-indigo-600 mb-4">
          {label}
        </span>
      </AnimateOnScroll>
      <AnimateOnScroll delay={0.1}>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 text-balance">
          {title}
        </h2>
      </AnimateOnScroll>
      {description && (
        <AnimateOnScroll delay={0.2}>
          <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto text-balance">
            {description}
          </p>
        </AnimateOnScroll>
      )}
    </div>
  );
}
