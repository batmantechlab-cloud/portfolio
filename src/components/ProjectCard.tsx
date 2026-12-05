import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";
import ProjectCover from "./ProjectCover";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block h-full overflow-hidden rounded-3xl border border-ink-100 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(15,23,42,0.35)]"
    >
      <ProjectCover project={project} />
      <div className="p-7">
        <div className="flex items-center justify-between gap-4">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">
            {project.category}
          </span>
          <span className="grid h-9 w-9 place-items-center rounded-full border border-ink-100 text-ink-500 transition-all duration-300 group-hover:border-ink-950 group-hover:bg-ink-950 group-hover:text-white">
            <ArrowUpRight size={16} />
          </span>
        </div>
        <h3 className="mt-3 text-xl font-semibold">{project.title}</h3>
        <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-ink-600">
          {project.description}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li
              key={t}
              className="rounded-full bg-ink-50 px-3 py-1 text-xs font-medium text-ink-600"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
