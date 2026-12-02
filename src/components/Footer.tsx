"use client";

import { ArrowUp, Mail, MessageCircle } from "lucide-react";
import { SOCIAL_LINKS, NAV_LINKS } from "@/lib/data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="container-tight px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <a
              href="#"
              className="text-xl font-bold tracking-tight text-slate-900 hover:text-indigo-600 transition-colors"
            >
              Batman Tech Lab<span className="text-indigo-600">.</span>
            </a>
            <p className="text-sm text-slate-400 mt-1">
              Customized Software Solutions & Product Development
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate-400 hover:text-slate-700 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              className="text-slate-400 hover:text-indigo-600 transition-colors"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
            <a
              href={`${SOCIAL_LINKS.whatsapp}?text=Hi%20Batman%20Tech%20Lab,%20I%20visited%20your%20website%20and%20would%20like%20to%20discuss%20a%20project.`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-indigo-600 transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle size={18} />
            </a>
            <span className="w-px h-5 bg-slate-200" />
            <a
              href="#"
              className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:border-indigo-200 transition-all"
              aria-label="Back to top"
            >
              <ArrowUp size={16} />
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 text-center">
          <p className="text-xs text-slate-400">
            &copy; {currentYear} Batman Tech Lab. Crafted with precision.
          </p>
        </div>
      </div>
    </footer>
  );
}
