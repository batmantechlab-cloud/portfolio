import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { WHATSAPP_MESSAGE } from "@/lib/site";
import { Reveal } from "./motion";

export default function CtaBand({
  title = "Have a project in mind?",
  text = "Tell us what you need. We'll reply within 24 hours with next steps and a clear estimate.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="container-site py-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-ink-950 px-8 py-16 text-center sm:px-16 md:py-20">
          <div aria-hidden className="grid-bg-dark absolute inset-0" />
          <div
            aria-hidden
            className="absolute left-1/2 top-0 h-64 w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/40 blur-[100px]"
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold leading-tight !text-white sm:text-5xl text-balance">
              {title}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-300">{text}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link href="/#contact" className="btn-primary group">
                Get a free quote
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
              <a
                href={WHATSAPP_MESSAGE}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-light"
              >
                <MessageCircle size={16} />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
