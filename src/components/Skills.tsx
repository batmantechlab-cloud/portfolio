"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimateOnScroll from "./AnimateOnScroll";
import SectionHeading from "./SectionHeading";
import { SKILL_CATEGORIES } from "@/lib/data";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="skills" className="section-padding section-alt">
      <div className="container-tight">
        <SectionHeading
          label="Skills"
          title="Technologies & expertise"
          description="Batman Tech Lab has deep expertise across the full stack — from pixel-perfect frontends to scalable backend systems and everything in between."
        />

        <AnimateOnScroll>
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {SKILL_CATEGORIES.map((category, i) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.title}
                  onClick={() => setActiveCategory(i)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeCategory === i
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                      : "text-slate-600 bg-white border border-slate-200 hover:border-slate-300 hover:text-slate-900"
                  }`}
                >
                  <Icon size={16} />
                  {category.title}
                </button>
              );
            })}
          </div>
        </AnimateOnScroll>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {SKILL_CATEGORIES[activeCategory].skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="group card rounded-xl p-6"
              >
                <h3 className="text-slate-900 font-semibold mb-2 group-hover:text-indigo-600 transition-colors">
                  {skill.name}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {skill.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
