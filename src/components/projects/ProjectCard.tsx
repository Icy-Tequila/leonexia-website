import Link from "next/link";
import type { work } from "@/data/projects";
import { ProjectArt } from "./ProjectArt";

// A project tile. It is only a link when the project has a case study page.
export function ProjectCard({ project }: { project: (typeof work)[number] }) {
  const body = (
    <>
      <div className="relative">
        <ProjectArt name={project.art} className="h-[250px] rounded-[26px] sm:aspect-[31/20] sm:h-auto sm:rounded-[28px] shadow-[0_30px_60px_-36px_rgba(14,43,37,0.5)]" />
        <span className="absolute top-4 left-4 rounded-full bg-white/85 px-3 py-1.5 text-xs font-medium">{project.category} · Sample</span>
      </div>
      <div className="mt-5 flex items-center justify-between gap-4">
        <h3 className="font-display text-2xl tracking-[-0.015em] lg:text-[28px]">{project.name}</h3>
        <span className="shrink-0 text-sm text-muted">{project.slug ? <span className="text-xl text-ink" aria-hidden="true">↗</span> : "Case study coming soon"}</span>
      </div>
      <p className="mt-2 max-w-[520px] text-[15px] leading-relaxed text-muted">{project.description}</p>
    </>
  );
  return project.slug ? <Link href={`/projects/${project.slug}/`} className="group block">{body}</Link> : <div>{body}</div>;
}
