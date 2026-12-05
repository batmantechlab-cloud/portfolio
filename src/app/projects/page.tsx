import type { Metadata } from "next";
import { PROJECTS } from "@/lib/data";
import { SITE } from "@/lib/site";
import ProjectCard from "@/components/ProjectCard";
import CtaBand from "@/components/CtaBand";
import { MaskedLines, Reveal, Stagger, StaggerItem } from "@/components/motion";

export const metadata: Metadata = {
  title: "Our Work: Websites, E-Commerce & SaaS Projects",
  description:
    "Explore websites, B2B e-commerce platforms, SaaS dashboards and digital products built by Batman Tech Lab for businesses in manufacturing, education, retail and more.",
  alternates: { canonical: "/projects" },
  openGraph: { url: "/projects", title: `Our Work | ${SITE.name}` },
};

export default function ProjectsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: `Projects by ${SITE.name}`,
        url: `${SITE.url}/projects`,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: PROJECTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE.url}/projects/${p.slug}`,
            name: p.title,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE.url}/projects` },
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
      <section className="relative overflow-hidden pb-16 pt-36 md:pb-20 md:pt-44">
        <div aria-hidden className="grid-bg mask-fade-b absolute inset-0" />
        <div className="container-site relative max-w-3xl text-center">
          <Reveal>
            <p className="eyebrow">Our work</p>
          </Reveal>
          <h1 className="mt-5 text-4xl font-bold leading-[1.08] sm:text-6xl">
            <MaskedLines lines={["Projects built for", "real businesses"]} delay={0.1} />
          </h1>
          <Reveal delay={0.35}>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-600">
              Platforms, websites and products we&apos;ve designed, developed and
              launched for clients across industries.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-12">
        <Stagger className="container-site grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <StaggerItem key={project.slug}>
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <CtaBand title="Want results like these?" />
    </>
  );
}
