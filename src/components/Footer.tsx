import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { PROJECTS, SERVICES } from "@/lib/data";
import { SITE, WHATSAPP_MESSAGE } from "@/lib/site";
import Logo from "./Logo";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink-950 text-ink-300">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-400">
            {SITE.tagline}. Websites, e-commerce, SaaS and business software,
            built in {SITE.region}, India.
          </p>
          <div className="mt-6 flex gap-2">
            {[
              { href: `mailto:${SITE.email}`, label: "Email", icon: Mail },
              { href: WHATSAPP_MESSAGE, label: "WhatsApp", icon: MessageCircle },
            ].map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-ink-300 transition-colors hover:border-white/30 hover:text-white"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <FooterCol title="Services">
          {SERVICES.slice(0, 5).map((s) => (
            <li key={s.title}>
              <Link href="/#services" className="hover:text-white">
                {s.title}
              </Link>
            </li>
          ))}
        </FooterCol>

        <FooterCol title="Work">
          {PROJECTS.slice(0, 5).map((p) => (
            <li key={p.slug}>
              <Link href={`/projects/${p.slug}`} className="hover:text-white">
                {p.title}
              </Link>
            </li>
          ))}
        </FooterCol>

        <FooterCol title="Company">
          <li><Link href="/#about" className="hover:text-white">About</Link></li>
          <li><Link href="/#process" className="hover:text-white">Process</Link></li>
          <li><Link href="/projects" className="hover:text-white">All projects</Link></li>
          <li><Link href="/#contact" className="hover:text-white">Contact</Link></li>
        </FooterCol>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col justify-between gap-3 py-6 text-xs text-ink-500 sm:flex-row">
          <p>&copy; {year} {SITE.name}. All rights reserved.</p>
          <p>{SITE.region}, India</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-sm font-semibold !text-white">{title}</h3>
      <ul className="mt-5 space-y-3 text-sm transition-colors">{children}</ul>
    </div>
  );
}
