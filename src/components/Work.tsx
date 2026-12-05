import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import { Stagger, StaggerItem } from "./motion";

export default function Work() {
  return (
    <section id="work" className="section bg-ink-50/60">
      <div className="container-site">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects we've delivered"
          description="Real platforms running for real businesses, from B2B commerce to education and manufacturing."
        >
          <Link href="/projects" className="btn-outline group">
            All projects
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </SectionHeading>

        <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.slice(0, 6).map((project) => (
            <StaggerItem key={project.slug}>
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
