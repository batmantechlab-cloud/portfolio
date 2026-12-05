import Image from "next/image";
import type { Project } from "@/lib/data";

/** Project banner: the real site screenshot in a browser frame on a branded backdrop. */
export default function ProjectCover({
  project,
  large = false,
  priority = false,
}: {
  project: Project;
  large?: boolean;
  priority?: boolean;
}) {
  const host = project.url
    ? project.url.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : "Private client project";

  return (
    <div
      className={`relative overflow-hidden bg-ink-950 ${large ? "aspect-[16/9]" : "aspect-[16/10]"}`}
    >
      <div aria-hidden className="grid-bg-dark absolute inset-0" />
      <div
        aria-hidden
        className="absolute -right-16 -top-16 h-72 w-72 rounded-full opacity-40 blur-3xl transition-transform duration-700 group-hover:scale-125"
        style={{ backgroundColor: project.accent }}
      />
      <div
        aria-hidden
        className="absolute -bottom-24 -left-10 h-56 w-56 rounded-full opacity-25 blur-3xl"
        style={{ backgroundColor: project.accent }}
      />

      {/* Browser frame */}
      <div
        className={`absolute inset-x-[7%] bottom-0 flex flex-col overflow-hidden rounded-t-xl border border-b-0 border-white/15 bg-ink-900 shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.6)] transition-transform duration-700 ease-out group-hover:-translate-y-2 ${
          large ? "top-[10%]" : "top-[12%]"
        }`}
      >
        <div className="flex shrink-0 items-center gap-2 border-b border-white/10 bg-ink-900 px-4 py-2.5">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="ml-3 truncate rounded-md bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-white/50">
            {host}
          </span>
        </div>

        <div className="relative flex-1 overflow-hidden bg-white">
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title}: ${project.category} website designed and developed by Batman Tech Lab`}
              fill
              priority={priority}
              sizes={large ? "(min-width: 1216px) 1100px, 90vw" : "(min-width: 1024px) 560px, 90vw"}
              className="object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full flex-col justify-center gap-3 bg-ink-900 p-6 sm:p-10">
              <span className="h-1 w-10 rounded-full" style={{ backgroundColor: project.accent }} />
              <span
                className={`font-display font-bold leading-tight text-white ${
                  large ? "text-3xl sm:text-5xl" : "text-xl sm:text-2xl"
                }`}
              >
                {project.title}
              </span>
              <span className="flex gap-2">
                <span className="h-1.5 w-24 rounded-full bg-white/15" />
                <span className="h-1.5 w-16 rounded-full bg-white/10" />
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
