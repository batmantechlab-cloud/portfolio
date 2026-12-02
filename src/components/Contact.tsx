"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Mail,
  MessageCircle,
  MapPin,
  CheckCircle,
  Loader2,
  ArrowRight,
} from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";
import SectionHeading from "./SectionHeading";
import { SOCIAL_LINKS } from "@/lib/data";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      if (res.ok) {
        setStatus("sent");
        setFormState({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 3000);
      }
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  const contactActions = [
    {
      icon: Mail,
      label: "Email Us",
      description: "Send an email — get a response within 24 hours",
      href: `mailto:${SOCIAL_LINKS.email}`,
      color: "bg-indigo-50 border-indigo-100 text-indigo-600",
      hoverColor: "hover:bg-indigo-100",
    },
    {
      icon: MessageCircle,
      label: "Chat on WhatsApp",
      description: "Quick response — message directly on WhatsApp",
      href: `${SOCIAL_LINKS.whatsapp}?text=Hi%20Batman%20Tech%20Lab,%20I%20visited%20your%20website%20and%20would%20like%20to%20discuss%20a%20project.`,
      color: "bg-emerald-50 border-emerald-100 text-emerald-600",
      hoverColor: "hover:bg-emerald-100",
    },
  ];

  return (
    <section id="contact" className="section-padding">
      <div className="container-tight">
        <SectionHeading
          label="Contact"
          title="Let's build something great"
          description="Have a project in mind? Batman Tech Lab would love to hear about it. Reach out through any channel — typically responds within 24 hours."
        />

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          <div className="lg:col-span-2 space-y-4">
            {contactActions.map((action, i) => {
              const Icon = action.icon;
              return (
                <AnimateOnScroll key={action.label} delay={i * 0.1}>
                  <a
                    href={action.href}
                    target={action.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className={`group flex items-center gap-4 p-4 rounded-xl border ${action.color} ${action.hoverColor} transition-all duration-300`}
                  >
                    <div className="w-11 h-11 rounded-lg bg-white/80 flex items-center justify-center flex-shrink-0 shadow-sm">
                      <Icon size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-slate-900">
                        {action.label}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {action.description}
                      </div>
                    </div>
                    <ArrowRight
                      size={16}
                      className="text-slate-300 group-hover:text-slate-500 group-hover:translate-x-1 transition-all flex-shrink-0"
                    />
                  </a>
                </AnimateOnScroll>
              );
            })}

            <AnimateOnScroll delay={0.4}>
              <div className="flex items-center gap-2 text-slate-500 pt-2 pl-1">
                <MapPin size={15} className="text-indigo-600 flex-shrink-0" />
                <span className="text-sm">Karur, Tamil Nadu, India</span>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={0.5}>
              <div className="mt-4 p-5 bg-indigo-50 border border-indigo-100 rounded-xl">
                <p className="text-sm text-slate-600 leading-relaxed">
                  <span className="text-slate-900 font-medium">
                    Prefer a quick chat?
                  </span>{" "}
                  Hit the WhatsApp button above — Batman Tech Lab responds
                  as soon as possible.
                </p>
              </div>
            </AnimateOnScroll>
          </div>

          <AnimateOnScroll className="lg:col-span-3" direction="right">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-slate-700 mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-slate-700 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-slate-700 mb-2"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  required
                  value={formState.subject}
                  onChange={(e) =>
                    setFormState({ ...formState, subject: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-slate-700 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all resize-none"
                  placeholder="Describe your project..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === "sending" || status === "sent"}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-indigo-600 text-white font-medium hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "sending" && (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Sending...
                  </>
                )}
                {status === "sent" && (
                  <>
                    <CheckCircle size={16} />
                    Sent Successfully!
                  </>
                )}
                {status === "error" && "Failed — try again"}
                {status === "idle" && (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
