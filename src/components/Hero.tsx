"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PROJECTS, STATS } from "@/lib/data";
import { Counter, EASE, MaskedLines } from "./motion";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});

export default function Hero() {
  const featured = PROJECTS.slice(0, 5);

  return (
    <section className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
      <div aria-hidden className="grid-bg mask-fade-b absolute inset-0" />
      <div
        aria-hidden
        className="absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-brand-100/50 blur-[120px]"
      />

      <div className="container-site relative grid items-center gap-16 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.p {...fadeUp(0)} className="eyebrow">
            Software development company
          </motion.p>

          <h1 className="mt-6 text-[2.6rem] font-bold leading-[1.05] sm:text-6xl lg:text-[4.25rem]">
            <MaskedLines
              delay={0.1}
              lines={[
                "We build software",
                <>
                  that <span className="text-brand-600">grows</span> your
                </>,
                "business.",
              ]}
            />
          </h1>

          <motion.p
            {...fadeUp(0.5)}
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink-600 text-pretty"
          >
            Batman Tech Lab designs and develops custom websites, e-commerce
            platforms and SaaS products for growing businesses, built with
            modern technology and SEO in mind from day one.
          </motion.p>

          <motion.div {...fadeUp(0.65)} className="mt-9 flex flex-wrap gap-3">
            <Link href="/#contact" className="btn-primary group">
              Start your project
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            <Link href="/projects" className="btn-outline">
              View our work
            </Link>
          </motion.div>

          <motion.dl
            {...fadeUp(0.8)}
            className="mt-14 grid max-w-lg grid-cols-3 divide-x divide-ink-100 border-t border-ink-100 pt-8"
          >
            {STATS.map((s) => (
              <div key={s.label} className="px-4 first:pl-0">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl font-bold text-ink-950">
                  <Counter value={s.value} suffix={s.suffix} />
                </dd>
                <dd className="mt-1 text-xs font-medium text-ink-500 sm:text-sm">
                  {s.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Recent work panel */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.35, ease: EASE }}
          className="relative"
        >
          <div className="rounded-3xl border border-ink-100 bg-white/80 p-2 shadow-[0_30px_80px_-30px_rgba(15,23,42,0.35)] backdrop-blur">
            <div className="rounded-[20px] border border-ink-100 bg-white">
              <div className="flex items-center justify-between border-b border-ink-100 px-6 py-4">
                <span className="text-sm font-semibold text-ink-950">Recent projects</span>
                <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  </span>
                  Live
                </span>
              </div>
              <ul>
                {featured.map((p, i) => (
                  <motion.li
                    key={p.slug}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, delay: 0.7 + i * 0.1, ease: EASE }}
                  >
                    <Link
                      href={`/projects/${p.slug}`}
                      className="group flex items-center gap-4 border-b border-ink-100 px-6 py-4 transition-colors last:border-0 hover:bg-ink-50"
                    >
                      <span
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-xl font-display text-sm font-bold text-white"
                        style={{ backgroundColor: p.accent }}
                      >
                        {p.title.charAt(0)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-ink-950">
                          {p.title}
                        </span>
                        <span className="block text-xs text-ink-500">{p.category}</span>
                      </span>
                      <ArrowUpRight
                        size={16}
                        className="text-ink-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-950"
                      />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2, ease: EASE }}
            className="absolute -bottom-12 -left-6 hidden items-center gap-3 rounded-2xl border border-ink-100 bg-white px-4 py-3 shadow-xl sm:flex"
          >
            <CheckCircle2 size={20} className="text-brand-600" />
            <span className="text-sm">
              <span className="block font-semibold text-ink-950">SEO-ready builds</span>
              <span className="block text-xs text-ink-500">Fast, indexable, mobile-first</span>
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
