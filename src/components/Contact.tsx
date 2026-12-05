"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2, Mail, MapPin, MessageCircle } from "lucide-react";
import { SITE, WHATSAPP_MESSAGE } from "@/lib/site";
import { Reveal } from "./motion";

type Status = "idle" | "sending" | "sent" | "error";

const EMPTY = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<Status>("idle");

  const update =
    (key: keyof typeof EMPTY) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      setForm(EMPTY);
    } catch {
      setStatus("error");
    }
  };

  const channels = [
    {
      icon: Mail,
      label: "Email",
      value: SITE.email,
      href: `mailto:${SITE.email}`,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: SITE.phone,
      href: WHATSAPP_MESSAGE,
    },
    {
      icon: MapPin,
      label: "Location",
      value: `${SITE.region}, India`,
    },
  ];

  return (
    <section id="contact" className="section bg-ink-50/60">
      <div className="container-site grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow">Contact</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-[2.6rem] text-balance">
              Let&apos;s talk about your project
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 text-lg leading-relaxed text-ink-600">
              Share a few details and we&apos;ll get back to you within 24 hours
              with questions, ideas and an estimate. No obligation.
            </p>
          </Reveal>

          <ul className="mt-10 space-y-3">
            {channels.map((c, i) => {
              const Icon = c.icon;
              const inner = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-ink-100 bg-white text-brand-600">
                    <Icon size={18} />
                  </span>
                  <span>
                    <span className="block text-xs font-medium text-ink-500">{c.label}</span>
                    <span className="block text-[15px] font-semibold text-ink-950">{c.value}</span>
                  </span>
                </>
              );
              return (
                <Reveal as="li" key={c.label} delay={0.2 + i * 0.06}>
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 rounded-2xl p-2 transition-colors hover:bg-white"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 p-2">{inner}</div>
                  )}
                </Reveal>
              );
            })}
          </ul>
        </div>

        <Reveal delay={0.1}>
          <div className="relative rounded-3xl border border-ink-100 bg-white p-7 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.3)] sm:p-10">
            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[420px] flex-col items-center justify-center text-center"
                >
                  <CheckCircle2 size={48} className="text-emerald-500" strokeWidth={1.5} />
                  <h3 className="mt-5 text-2xl font-semibold">Thank you!</h3>
                  <p className="mt-2 max-w-sm text-ink-600">
                    Your message has been sent. We&apos;ll be in touch within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="btn-outline mt-8"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-2 block text-sm font-medium text-ink-800">Name</span>
                      <input
                        required
                        name="name"
                        autoComplete="name"
                        value={form.name}
                        onChange={update("name")}
                        className="field"
                        placeholder="Your name"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-2 block text-sm font-medium text-ink-800">Email</span>
                      <input
                        required
                        type="email"
                        name="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={update("email")}
                        className="field"
                        placeholder="you@company.com"
                      />
                    </label>
                  </div>
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-ink-800">Subject</span>
                    <input
                      required
                      name="subject"
                      value={form.subject}
                      onChange={update("subject")}
                      className="field"
                      placeholder="e.g. New e-commerce website"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-ink-800">
                      Project details
                    </span>
                    <textarea
                      required
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={update("message")}
                      className="field resize-none"
                      placeholder="Tell us about your business, goals and timeline…"
                    />
                  </label>

                  {status === "error" && (
                    <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                      Something went wrong. Please try again or email us at {SITE.email}.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn-primary group w-full disabled:opacity-70"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 size={16} className="animate-spin" /> Sending…
                      </>
                    ) : (
                      <>
                        Send message
                        <ArrowRight
                          size={16}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-ink-500">
                    We reply within 24 hours. Your details are never shared.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
