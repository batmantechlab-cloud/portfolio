"use client";

import { motion } from "framer-motion";
import { ArrowDown, ExternalLink, MessageCircle } from "lucide-react";
import TextReveal from "./TextReveal";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-indigo-50/60 via-white to-white">
      {/* Animated decorative orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-gradient-to-br from-indigo-200/40 to-violet-200/40 rounded-full blur-[100px]"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] bg-gradient-to-br from-cyan-200/30 to-indigo-200/30 rounded-full blur-[100px]"
      />

      {/* Floating geometric shapes */}
      <motion.div
        animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 right-[15%] w-16 h-16 border-2 border-indigo-200/50 rounded-2xl hidden lg:block"
      />
      <motion.div
        animate={{ y: [10, -10, 10], rotate: [0, -5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/3 left-[12%] w-10 h-10 bg-indigo-100/60 rounded-full hidden lg:block"
      />
      <motion.div
        animate={{ y: [-15, 5, -15], rotate: [0, 10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] left-[20%] w-6 h-6 bg-violet-200/50 rounded-lg hidden lg:block"
      />

      <div className="relative z-10 container-tight px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Available for new projects
          </span>
        </motion.div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
          <TextReveal
            text="Batman Tech Lab"
            className="gradient-text"
            delay={0.2}
          />
          <br />
          <TextReveal
            text="Customized Software Solutions"
            className="text-slate-500 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold"
            delay={0.6}
            staggerDelay={0.03}
          />
          <br />
          <TextReveal
            text="& Product Development"
            className="text-slate-500 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold"
            delay={0.9}
            staggerDelay={0.03}
          />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-lg sm:text-xl text-slate-500 max-w-2xl mx-auto mb-10 text-balance"
        >
          Batman Tech Lab provides end-to-end IT services — web development,
          e-commerce platforms, SaaS products, and customized software for
          businesses of all sizes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-indigo-600 text-white font-medium hover:bg-indigo-700 shadow-lg shadow-indigo-200 hover:shadow-xl hover:shadow-indigo-300 transition-all duration-300"
          >
            View Our Work
            <ExternalLink
              size={16}
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-slate-300 text-slate-700 font-medium hover:border-slate-400 hover:text-slate-900 transition-all duration-300"
          >
            <MessageCircle size={16} />
            Get In Touch
          </motion.a>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-400 hover:text-slate-600 transition-colors"
        aria-label="Scroll to about"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown size={20} />
        </motion.div>
      </motion.a>
    </section>
  );
}
