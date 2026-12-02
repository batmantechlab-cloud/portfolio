"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import BrowserMockup from "@/components/BrowserMockup";
import type { Project } from "@/lib/data";
import type { ProjectBlog } from "@/lib/project-content";

interface Props {
  project: Project;
  content: ProjectBlog;
  nextProject: Project;
}

export default function ProjectPageClient({
  project,
  content,
  nextProject,
}: Props) {
  return (
    <>
      {/* Browser mockup */}
      <div className="container-tight px-4 sm:px-6 lg:px-8 -mt-12 relative z-10 mb-16">
        <AnimateOnScroll>
          <div className="max-w-4xl mx-auto">
            <BrowserMockup
              gradient={project.color}
              title={project.title}
              url={project.url}
            />
          </div>
        </AnimateOnScroll>
      </div>

      {/* Article content */}
      <article className="container-tight px-4 sm:px-6 lg:px-8 pb-24">
        <div className="max-w-3xl mx-auto">
          {/* Overview */}
          <AnimateOnScroll>
            <section className="mb-16">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">
                Project Overview
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                {content.overview}
              </p>
            </section>
          </AnimateOnScroll>

          {/* Challenge */}
          <AnimateOnScroll>
            <section className="mb-16">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">
                The Challenge
              </h2>
              <div className="p-6 sm:p-8 bg-amber-50 border border-amber-200 rounded-2xl">
                <p className="text-slate-700 leading-relaxed">
                  {content.challenge}
                </p>
              </div>
            </section>
          </AnimateOnScroll>

          {/* Approach */}
          <AnimateOnScroll>
            <section className="mb-16">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">
                The Approach
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                {content.approach}
              </p>
            </section>
          </AnimateOnScroll>

          {/* Technical Architecture */}
          <AnimateOnScroll>
            <section className="mb-16">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">
                Technical Architecture
              </h2>
              <div className="p-6 sm:p-8 bg-slate-50 border border-slate-200 rounded-2xl">
                <p className="text-slate-700 leading-relaxed font-mono text-sm sm:text-base">
                  {content.techArchitecture}
                </p>
              </div>
            </section>
          </AnimateOnScroll>

          {/* Key Features */}
          <section className="mb-16">
            <AnimateOnScroll>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-8">
                Key Features
              </h2>
            </AnimateOnScroll>

            <div className="space-y-6">
              {content.features.map((feature, i) => (
                <AnimateOnScroll key={feature.title} delay={i * 0.1}>
                  <div className="group p-6 sm:p-8 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
                    <div className="flex items-start gap-4">
                      <span
                        className={`flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br ${project.color} flex items-center justify-center text-white text-sm font-bold`}
                      >
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                          {feature.title}
                        </h3>
                        <p className="text-slate-500 leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </section>

          {/* Results */}
          <section className="mb-16">
            <AnimateOnScroll>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-8">
                Results & Impact
              </h2>
            </AnimateOnScroll>

            <div className="grid sm:grid-cols-2 gap-4">
              {content.results.map((result, i) => (
                <AnimateOnScroll key={i} delay={i * 0.08}>
                  <div className="flex items-start gap-3 p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </span>
                    <span className="text-sm text-slate-700 font-medium">
                      {result}
                    </span>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </section>

          {/* Lessons Learned */}
          <AnimateOnScroll>
            <section className="mb-20">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">
                Lessons Learned
              </h2>
              <blockquote className="border-l-4 border-indigo-500 pl-6 py-2">
                <p className="text-lg text-slate-600 leading-relaxed italic">
                  {content.lessonsLearned}
                </p>
              </blockquote>
            </section>
          </AnimateOnScroll>

          {/* Tech stack summary */}
          <AnimateOnScroll>
            <section className="mb-20 p-6 sm:p-8 bg-slate-50 border border-slate-200 rounded-2xl">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-sm text-slate-700 font-medium shadow-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </section>
          </AnimateOnScroll>
        </div>

        {/* Next project CTA */}
        <AnimateOnScroll>
          <div className="max-w-3xl mx-auto border-t border-slate-200 pt-12">
            <p className="text-sm text-slate-400 font-medium uppercase tracking-wider mb-3">
              Next Case Study
            </p>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex items-center justify-between p-6 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-all"
            >
              <div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  {nextProject.title}
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  {nextProject.category}
                </p>
              </div>
              <ArrowRight
                size={20}
                className="text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all"
              />
            </Link>
          </div>
        </AnimateOnScroll>
      </article>
    </>
  );
}
