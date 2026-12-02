import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink, ArrowRight } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import { PROJECT_CONTENT } from "@/lib/project-content";
import BrowserMockup from "@/components/BrowserMockup";
import ProjectPageClient from "./client";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: `${project.title} — ${project.category} | Built by Batman Tech Lab`,
    description: project.description,
    openGraph: {
      title: `${project.title} — Case Study by Batman Tech Lab`,
      description: project.description,
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  const content = PROJECT_CONTENT[slug];

  if (!project || !content) notFound();

  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: `${project.title} — ${project.category} | Built by Batman Tech Lab`,
            description: project.description,
            author: {
              "@type": "Person",
              name: "Batman Tech Lab",
            },
            keywords: project.tech.join(", "),
          }),
        }}
      />

      {/* Hero */}
      <section
        className={`relative pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-br ${project.color} overflow-hidden`}
      >
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:48px_48px]" />

        <div className="relative container-tight px-4 sm:px-6 lg:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-white text-sm font-medium mb-4">
              {project.category}
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
              {project.title}
            </h1>

            <p className="text-lg text-white/85 leading-relaxed mb-6 max-w-2xl">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {project.tech.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-white/15 text-white text-sm font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-900 font-medium hover:bg-white/90 shadow-lg transition-all"
            >
              Visit Live Site
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Client-side animated content */}
      <ProjectPageClient
        project={project}
        content={content}
        nextProject={nextProject}
      />
    </>
  );
}
