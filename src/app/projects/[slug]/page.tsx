import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronRight } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import { PROJECT_CONTENT } from "@/lib/project-content";
import { SITE } from "@/lib/site";
import ProjectCover from "@/components/ProjectCover";
import CtaBand from "@/components/CtaBand";
import { MaskedLines, Reveal, Stagger, StaggerItem } from "@/components/motion";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};
  const title = `${project.title}: ${project.category} Project`;
  return {
    title,
    description: project.description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      type: "article",
      url: `/projects/${slug}`,
      title: `${title} | ${SITE.name}`,
      description: project.description,
    },
    twitter: { title: `${title} | ${SITE.name}`, description: project.description },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const project = PROJECTS[index];
  const content = PROJECT_CONTENT[slug];
  if (!project || !content) notFound();

  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const host = project.url?.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const pageUrl = `${SITE.url}/projects/${slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${pageUrl}#work`,
        name: project.title,
        headline: `${project.title}: ${project.category} Project`,
        description: project.description,
        url: pageUrl,
        genre: project.category,
        keywords: project.tech.join(", "),
        creator: { "@id": `${SITE.url}/#organization` },
        ...(project.url && { sameAs: project.url }),
        ...(project.image && { image: `${SITE.url}${project.image}` }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE.url}/projects` },
          { "@type": "ListItem", position: 3, name: project.title, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header */}
      <section className="relative overflow-hidden pb-14 pt-32 md:pt-40">
        <div aria-hidden className="grid-bg mask-fade-b absolute inset-0" />
        <div className="container-site relative">
          <Reveal>
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-1.5 text-sm text-ink-500">
                <li><Link href="/" className="hover:text-ink-950">Home</Link></li>
                <li aria-hidden><ChevronRight size={14} /></li>
                <li><Link href="/projects" className="hover:text-ink-950">Projects</Link></li>
                <li aria-hidden><ChevronRight size={14} /></li>
                <li aria-current="page" className="font-medium text-ink-950">{project.title}</li>
              </ol>
            </nav>
          </Reveal>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <Reveal delay={0.05}>
                <span className="inline-flex items-center gap-2 rounded-full border border-ink-100 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-ink-600">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: project.accent }} />
                  {project.category}
                </span>
              </Reveal>
              <h1 className="mt-5 text-4xl font-bold leading-[1.05] sm:text-6xl">
                <MaskedLines lines={[project.title]} delay={0.1} />
              </h1>
              <Reveal delay={0.3}>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-600 text-pretty">
                  {project.description}
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.4} className="flex flex-wrap gap-3 lg:justify-end">
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-dark group"
                >
                  Visit live site
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              )}
              <Link href="/#contact" className={project.url ? "btn-outline" : "btn-dark"}>
                Start a similar project
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Cover */}
      <section className="container-site">
        <Reveal y={40} className="group overflow-hidden rounded-[2rem] border border-ink-100 shadow-[0_40px_100px_-40px_rgba(15,23,42,0.45)]">
          <ProjectCover project={project} large priority />
        </Reveal>
      </section>

      {/* Body */}
      <section className="container-site grid gap-14 py-20 md:py-28 lg:grid-cols-[1fr_340px] lg:gap-20">
        <div className="min-w-0 space-y-20">
          <div>
            <Reveal><p className="eyebrow">Overview</p></Reveal>
            <Reveal delay={0.08}>
              <p className="mt-5 text-xl leading-relaxed text-ink-700 text-pretty">
                {content.overview}
              </p>
            </Reveal>
          </div>

          <div>
            <Reveal><p className="eyebrow">Key features</p></Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-4 text-3xl font-bold">What we built</h2>
            </Reveal>
            <Stagger className="mt-10 grid gap-4 sm:grid-cols-2">
              {content.features.map((f, i) => (
                <StaggerItem
                  as="article"
                  key={f.title}
                  className="rounded-3xl border border-ink-100 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(15,23,42,0.3)]"
                >
                  <span className="font-display text-sm font-semibold text-brand-600">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold">{f.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-600">{f.description}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          <div>
            <Reveal><p className="eyebrow">Outcomes</p></Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-4 text-3xl font-bold">What the platform delivers</h2>
            </Reveal>
            <Stagger as="ul" className="mt-10 grid gap-3 sm:grid-cols-2">
              {content.results.map((r) => (
                <StaggerItem
                  as="li"
                  key={r}
                  className="flex gap-3 rounded-2xl bg-ink-50 p-5 text-[15px] leading-relaxed text-ink-800"
                >
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-brand-600" />
                  {r}
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <div className="rounded-3xl border border-ink-100 bg-white p-7">
              <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-500">
                Project details
              </h2>
              <dl className="mt-6 divide-y divide-ink-100 text-sm">
                <div className="pb-4">
                  <dt className="text-ink-500">Industry</dt>
                  <dd className="mt-1 font-semibold text-ink-950">{project.category}</dd>
                </div>
                {project.url && (
                <div className="py-4">
                  <dt className="text-ink-500">Live website</dt>
                  <dd className="mt-1">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 break-all font-semibold text-brand-600 hover:underline"
                    >
                      {host} <ArrowUpRight size={14} className="shrink-0" />
                    </a>
                  </dd>
                </div>
                )}
                <div className="py-4">
                  <dt className="text-ink-500">Technologies</dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="rounded-full bg-ink-50 px-3 py-1 text-xs font-medium text-ink-700">
                        {t}
                      </span>
                    ))}
                  </dd>
                </div>
                <div className="pt-4">
                  <dt className="text-ink-500">Highlights</dt>
                  <dd className="mt-2">
                    <ul className="space-y-2">
                      {project.highlights.map((h) => (
                        <li key={h} className="flex gap-2 text-ink-800">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-600" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
              <Link href="/#contact" className="btn-primary mt-6 w-full">
                Discuss your project
              </Link>
            </div>
          </Reveal>
        </aside>
      </section>

      {/* Next project */}
      <section className="border-t border-ink-100">
        <Link href={`/projects/${next.slug}`} className="group block">
          <div className="container-site flex items-center justify-between gap-6 py-14 md:py-20">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">
                Next project
              </p>
              <p className="mt-3 font-display text-3xl font-bold text-ink-950 transition-colors group-hover:text-brand-600 sm:text-5xl">
                {next.title}
              </p>
              <p className="mt-2 text-ink-500">{next.category}</p>
            </div>
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-ink-200 transition-all duration-500 group-hover:border-ink-950 group-hover:bg-ink-950 group-hover:text-white sm:h-20 sm:w-20">
              <ArrowRight size={22} className="transition-transform duration-500 group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      </section>

      <CtaBand title="Want to build something similar?" />
    </>
  );
}
