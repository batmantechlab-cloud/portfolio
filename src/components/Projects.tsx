"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";
import SectionHeading from "./SectionHeading";
import { PROJECTS } from "@/lib/data";

function ProjectCard({ project, index }: { project: (typeof PROJECTS)[0]; index: number }) {
  return (
    <AnimateOnScroll delay={index * 0.08} direction={index % 2 === 0 ? "left" : "right"}>
      <div className="group block h-full">
        <motion.div
          whileHover={{ y: -6, transition: { duration: 0.3 } }}
          className="relative h-full card rounded-2xl overflow-hidden"
        >
          {/* Gradient accent bar */}
          <div
            className={`h-1.5 bg-gradient-to-r ${project.color} w-0 group-hover:w-full transition-all duration-500`}
          />

          <div className="p-6 sm:p-8">
            <div className="flex items-center justify-between mb-4">
              <span
                className={`inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${project.color} bg-clip-text text-transparent border border-slate-200`}
              >
                {project.category}
              </span>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-indigo-600 transition-colors"
                aria-label={`Visit ${project.title}`}
              >
                <ExternalLink size={16} />
              </a>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
              {project.title}
            </h3>

            <p className="text-sm text-slate-500 leading-relaxed mb-5 line-clamp-3">
              {project.description}
            </p>

            <ul className="space-y-2 mb-6">
              {project.highlights.slice(0, 3).map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2 text-sm text-slate-500"
                >
                  <span className="mt-1.5 accent-dot" />
                  {highlight}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 mb-5">
              {project.tech.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-md bg-slate-100 text-xs text-slate-600 font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>

            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700 group/link"
            >
              Read Case Study
              <ArrowRight
                size={14}
                className="group-hover/link:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        </motion.div>
      </div>
    </AnimateOnScroll>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="container-tight">
        <SectionHeading
          label="Projects"
          title="Projects delivered by Batman Tech Lab"
          description="Customized software solutions across fashion, manufacturing, e-commerce, education, IT services, and digital products — each built to solve real business problems."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
